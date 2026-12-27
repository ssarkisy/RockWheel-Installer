// RockWheel's window in zh-Hant: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("zh-Hant", {
 "checkButton": "檢查 iPod",
 "checking": "正在檢查⋯",
 "fromFolder": "從檔案夾安裝⋯",
 "footChecks": "開啟時檢查是否有新版本",
 "about": "關於",
 "sendLogs": "傳送記錄檔⋯",
 "showIn": {
  "mac": "在 Finder 中顯示",
  "windows": "在檔案總管中顯示",
  "linux": "在檔案夾中顯示"
 },
 "download": "下載 {mb} MB",
 "searching": "正在尋找你的 iPod⋯",
 "connectHead": "連接你的 iPod",
 "connectText": {
  "mac": "用它的連接線連接。使用原廠韌體時，它應會出現在 Finder 中；如果沒有，請先在 Finder 中為它啟用磁碟使用。",
  "windows": "用它的連接線連接。使用原廠韌體時，它應會出現在檔案總管中；如果沒有，請先在 iTunes 中為它開啟「啟用磁碟使用」。",
  "linux": "用傳輸線連接它。使用原廠韌體時，它應該會出現在檔案管理員中；如果沒有，請先在 Mac 的 Finder 或 PC 的 iTunes 中為它啟用磁碟使用。"
 },
 "moreHead": "連接了不只一部 iPod",
 "moreText": "{n, plural, other {連接了 # 部 iPod。請只留下要安裝的那一部。}}",
 "macHead": {
  "mac": "這部 iPod 已格式化為 Mac 格式",
  "windows": "這部 iPod 未格式化為 Windows 格式"
 },
 "macText": {
  "mac": "RockWheel 需要 Windows 格式（FAT32）。更換格式會清除 iPod 上的所有內容；RockWheel 安裝好後，與 Finder 同步即可找回音樂。",
  "windows": "RockWheel 需要 Windows 格式（FAT32）。請在這台電腦的 iTunes 中回復 iPod：這會將它格式化為 FAT32，並抹除它。請先同步它，然後安裝 RockWheel。",
  "linux": "RockWheel 需要 Windows 格式（FAT32），而 Linux 版的這個 App 目前還無法變更格式。請在 Windows 電腦的 iTunes 中回復 iPod（這會將它格式化為 FAT32 並清除），或在 Mac 上用 RockWheel 變更格式。然後安裝 RockWheel。"
 },
 "eraseHint": "在下一個畫面輸入 ERASE 之前，不會清除任何內容。",
 "erase": {
  "head": "要為 RockWheel 清除這部 iPod 嗎？",
  "text": "{name, select, none {將 iPod 改為 Windows 格式（FAT32）會清除上面的所有內容：音樂、照片、Podcast 以及你存放在上面的任何檔案。} other {將「{name}」改為 Windows 格式（FAT32）會清除上面的所有內容：音樂、照片、Podcast 以及你存放在上面的任何檔案。}}",
  "steps": {
   "mac": [
    "請先與 Finder 同步：只有這樣，上次同步後的播放次數和評分才會傳到 Mac。",
    "RockWheel 安裝好後，請再同步一次：音樂會從 Mac 回來。只存在 iPod 上的照片和檔案不會回來。"
   ],
   "windows": [
    "請先與 iTunes 同步：上次同步以來的播放次數和評分只有這樣才能傳到你的 PC。",
    "RockWheel 安裝好後，請再同步一次：音樂會從你的 PC 回來。只存在 iPod 上的照片和檔案不會回來。"
   ],
   "linux": [
    "請先在與它同步的電腦上用 Finder 或 iTunes 同步：上次同步以來的播放次數和評分只有這樣才能傳到那台電腦。",
    "RockWheel 安裝好後，請在那裡再同步一次：音樂會回來。只存在 iPod 上的照片和檔案不會回來。"
   ]
  },
  "stays": "{model, select, photo {Apple 的軟體會保留在 iPod photo 上，與 RockWheel 並存。} classic {Apple 的軟體會保留在 iPod classic 上，與 RockWheel 並存。} other {Apple 的軟體會保留在 iPod Video 上，與 RockWheel 並存。}}",
  "label": "輸入 ERASE 以確認",
  "note": {
   "mac": "在清除任何內容之前，macOS 會詢問你的密碼。在 RockWheel 告知完成之前，請保持 iPod 連接。",
   "windows": "在清除任何內容之前，Windows 會要求許可。在 RockWheel 告知完成之前，請保持 iPod 連接。",
   "linux": "在清除任何內容之前，系統會詢問你的密碼。在 RockWheel 告知完成之前，請保持 iPod 連接。"
  },
  "cancel": "取消",
  "button": "清除並安裝"
 },
 "noVolumeHead": "找不到 iPod 的音樂卷宗",
 "noVolumeText": {
  "mac": "Mac 看得到 iPod，但尚未裝載它的音樂卷宗。請稍候片刻，或拔除後重新連接。如果仍然沒有出現（例如清除未完成之後），請在 Finder 中回復 iPod：選擇它並按一下「回復 iPod」。",
  "windows": "Windows 看得到 iPod，但沒有給它磁碟機代號。它可能是 Mac 格式：「檢查 iPod」會告訴你。",
  "linux": "Linux 看到了 iPod，但沒有掛載它的音樂卷宗。請在檔案管理員中打開 iPod，或拔下後重新連接。"
 },
 "cantReadText": {
  "mac": "RockWheel 未獲准讀取 iPod。請在「系統設定」›「隱私權與安全性」›「檔案和檔案夾」›「可移除的卷宗」中允許。",
  "windows": "RockWheel 無法讀取 iPod 的磁碟機。",
  "linux": "RockWheel 無法讀取 iPod 的磁碟機。"
 },
 "classicRemountText": {
  "mac": "iPod 的音樂卷宗掛載的方式讓 RockWheel 無法使用它。開始後 RockWheel 會重新掛載它。",
  "windows": "iPod 的音樂卷宗掛載的方式讓 RockWheel 無法使用它。開始後 RockWheel 會重新掛載它。",
  "linux": "iPod 的音樂卷宗掛載的方式讓 RockWheel 無法使用它。開始後 RockWheel 會重新掛載它，Linux 可能會要求輸入密碼。"
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · 可用 {free}}}",
 "gb": "{n} GB",
 "noDevice": "沒有 iPod",
 "onYourIpod": "你的 iPod 上",
 "latest": "最新",
 "available": "可用",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "僅原廠韌體",
 "kindDev": "開發版本",
 "kindUnfinished": "更新未完成",
 "kindOther": "其他播放器的韌體（{target}）",
 "noRockWheel": "無",
 "versionUnknown": "不明",
 "latestUnknown": "—",
 "latestOffline": "無法檢查",
 "latestChecking": "正在檢查⋯",
 "noRelease": {
  "offline": "這台電腦未連上網際網路，因此無法下載 RockWheel。請檢查網際網路連線，然後再試一次。",
  "unreachable": "無法連線到 GitHub，因此無法下載 RockWheel。請檢查網際網路連線，然後再試一次。",
  "answered": "GitHub 傳回錯誤（HTTP {status}），因此無法下載 RockWheel。請稍後再試一次。"
 },
 "offers": {
  "install": "可以安裝 RockWheel {to}。你的音樂會留在 iPod 上，原廠韌體也會保留。",
  "rockbox": "Rockbox。它的設定會保存在名為 .rockbox-old 的檔案夾中。",
  "update": "有可用的更新 {from} → {to}。你的設定、資料庫和播放次數會維持不變。",
  "up_to_date": "iPod 上已是最新版本 {version}。",
  "newer": "{version} 比最新發佈的版本 {latest} 還新。",
  "development_build": "開發版本：不會單獨為它提供版本。",
  "unknown_version": "RockWheel，但無法讀取其版本。",
  "no_release": "",
  "not_supported": "不支援這部 iPod：RockWheel 可在 iPod Video（第 5 代和第 5.5 代）和 iPod photo 上執行。",
  "no_build": "最新版本 {version} 沒有適用於這部 iPod 的 RockWheel。",
  "finish": "更新到 {to} 尚未完成。完成之前，iPod 會啟動先前的版本。"
 },
 "go": {
  "install": "安裝 RockWheel {to}",
  "update": "更新到 {to}",
  "reinstall": "重新安裝 {version}",
  "finish": "完成更新到 {to}",
  "erase": "清除並安裝 RockWheel…",
  "remount": "重新掛載並繼續"
 },
 "passwordNote": {
  "mac": "macOS 會要求輸入你的密碼來讀取 iPod 的磁碟。「檢查 iPod」不會寫入任何內容。",
  "windows": "Windows 會要求你的許可來讀取 iPod 的磁碟。「檢查 iPod」不會寫入任何內容。",
  "linux": "系統會要求輸入你的密碼，以打開 iPod 的磁碟。「檢查 iPod」不會寫入任何內容。"
 },
 "goNote": {
  "mac": "macOS 會要求輸入一次你的密碼，以檢查 iPod 的磁碟。",
  "windows": "Windows 會要求一次你的許可，以檢查 iPod 的磁碟。",
  "linux": "系統會要求輸入你的密碼，以打開 iPod 的磁碟。"
 },
 "cancelledNote": {
  "mac": "已取消。未更改任何內容。",
  "windows": "已取消。未更改任何內容。",
  "linux": "已取消。未更改任何內容。如果你還沒有為這個帳號設定密碼（例如新的 Steam Deck），請打開 Konsole 並輸入 passwd。"
 },
 "resultHead": "檢查結果",
 "resultRaw": "完整報告",
 "cancelled": {
  "mac": "檢查已取消。未讀取任何內容。",
  "windows": "檢查已取消。未讀取任何內容。",
  "linux": "檢查已取消。未讀取任何內容。如果你還沒有為這個帳號設定密碼（例如新的 Steam Deck），請打開 Konsole 並輸入 passwd。"
 },
 "failed": "檢查失敗：{error}",
 "rows": {
  "model": "機型",
  "format": "格式",
  "bootloader": "開機載入程式",
  "partition": "韌體分割區",
  "sector": "磁區大小",
  "osos": "主要韌體映像檔",
  "next": "下一個映像檔",
  "gap": "開機載入程式之後的空間",
  "maxBoot": "原位可容納的最大開機載入程式",
  "method": "讀取方式",
  "patcherError": "ipodpatcher",
  "directError": "直接讀取",
  "refused": "已拒絕"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "另一款 iPod（機型 {number}）",
 "formatWin": "Windows（FAT32），「winpod」",
 "formatMac": "Mac（HFS+），「macpod」",
 "bootloaderYes": "{name, select, none {已安裝，{n, plural, other {# 位元組}}} other {已安裝，{n, plural, other {# 位元組}}（{name}）}}",
 "bootloaderNo": "未安裝",
 "bootloaderUnknown": "不明：無法讀取磁碟",
 "bytes": "{n, plural, other {# 位元組}}",
 "osos": "位於 {offset}，長度 {length}，開機載入程式位於 +{entry}",
 "methods": {
  "authopen": "macOS 的 authopen",
  "direct": "直接讀取",
  "helper": "輔助程式",
  "classic": "iPod 自身的檔案"
 },
 "run": {
  "headUpdate": "正在更新到 {version}",
  "headFinish": "正在完成更新到 {version}",
  "headFolder": "正在從檔案夾安裝",
  "sub": "請保持 iPod 連接。",
  "files": {
   "now": "正在下載 {version}",
   "nowFolder": "正在檢查檔案",
   "done": "已下載並檢查",
   "doneFolder": "檔案已檢查"
  },
  "ipod": {
   "now": "正在檢查 iPod",
   "nowNote": {
    "mac": "macOS 正在要求輸入你的密碼",
    "windows": "Windows 正在要求許可",
    "linux": "系統正在要求輸入密碼"
   },
   "done": "iPod 已檢查",
   "doneNote": "{model, select, photo {iPod photo，已準備好更新} classic {iPod classic，已準備好更新} other {iPod Video，已準備好更新}}",
   "doneNoteFirst": "{model, select, photo {iPod photo，已準備好安裝 RockWheel} classic {iPod classic，已準備好安裝 RockWheel} other {iPod Video，已準備好安裝 RockWheel}}"
  },
  "erase": {
   "now": "正在清除 iPod 並格式化為 Windows 格式",
   "nowNote": "請勿拔除 iPod",
   "done": "已清除並格式化為 Windows 格式",
   "checked": "{model, select, photo {iPod photo，Mac 格式} classic {iPod classic，已準備好格式化} other {iPod Video，Mac 格式}}"
  },
  "prepare": {
   "now": "正在準備 iPod 以啟動 RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows 再次要求許可"
   },
   "done": "iPod 已準備好啟動 RockWheel",
   "doneNote": "iPod 本身的韌體也會保留"
  },
  "copy": "正在拷貝 RockWheel {version}",
  "check": "正在檢查拷貝",
  "eject": {
   "mac": "正在退出",
   "windows": "正在安全移除"
  },
  "filesOf": "{total, plural, other {{done} / # 個檔案}}",
  "mbOf": "{done} / {total} MB",
  "stop": "停止",
  "stopping": "會在這個檔案之後停止⋯"
 },
 "done": {
  "head": "RockWheel {version} 已在你的 iPod 上",
  "ejected": {
   "mac": "iPod 已退出。",
   "windows": "iPod 已安全移除。"
  },
  "next": "拔除 iPod。它會自動重新啟動到 {version}。",
  "firstSteps": {
   "mac": [
    "拔除 iPod。如果它沒有自動重新啟動，請按住 Menu 和中央按鈕，直到它重新啟動。",
    "重新連接它。它會在 Finder 中顯示為 iPod：從那裡同步你的音樂。不要在 Finder 中選擇「回復」：那會抹除 iPod 並移除 RockWheel。",
    "拔除它。進度列執行時會載入資料庫。"
   ],
   "windows": [
    "拔除 iPod。如果它沒有自動重新啟動，請按住 Menu 和中央按鈕，直到它重新啟動。",
    "重新連接它。它會在 iTunes 中顯示為 iPod：從那裡同步你的音樂。不要在 iTunes 中選擇「回復」：那會抹除 iPod 並移除 RockWheel。",
    "拔除它。進度列執行時會載入資料庫。"
   ],
   "linux": [
    "拔除 iPod。如果它沒有自動重新啟動，請按住 Menu 和中央按鈕，直到它重新啟動。",
    "重新連接它。用 Mac 的 Finder 或 PC 的 iTunes 同步音樂，或在檔案管理員中把歌曲拷貝到它上面：iPod 會把它們加入資料庫。不要回復它：那會清除 iPod 並移除 RockWheel。",
    "拔除它。進度列執行時會載入資料庫。"
   ]
  },
  "convertedStep": "重新連接它。它會在 Finder 中顯示為 iPod：在那裡同步，你的音樂就會從 Mac 回來。不要在 Finder 中選擇「回復」：那會抹除 iPod 並移除 RockWheel。",
  "firstNote": "{model, select, photo {若要改為啟動原廠韌體，請在啟動時打開 Hold 開關。} classic {若要改為啟動 Apple 的軟體，請在啟動時打開 Hold 開關。} other {若要改為啟動原廠韌體（例如為了影片），請在啟動時打開 Hold 開關。}}",
  "rewritten": "{n, plural, other {有 # 個檔案寫入了兩次：第一次的拷貝讀回時不一致。}}",
  "gamesMissing": "這些檔案不含額外遊戲，因此遊戲維持原樣。",
  "button": "完成",
  "classicNote": {
   "mac": "不要在 Finder 中選擇「更新」或「回復」：更新會移除 RockWheel 的開機載入程式，回復會清除 iPod。",
   "windows": "不要在 iTunes 中選擇「更新」或「回復」：更新會移除 RockWheel 的開機載入程式，回復會清除 iPod。",
   "linux": "不要在 Finder 或 iTunes 中選擇「更新」或「回復」：更新會移除 RockWheel 的開機載入程式，回復會清除 iPod。"
  },
  "bootloaderOffered": "這台 iPod 的開機載入程式可能還不是 RockWheel 自己的：「重新安裝開機載入程式…」會透過 iPod 的更新模式把它裝進去。",
  "bootloaderIfApple": "拔除 iPod。它的檔案已更新。如果之後它啟動的是 Apple 的軟體，「重新安裝開機載入程式…」會把 RockWheel 的開機載入程式裝進去。",
  "rockboxBootloaderStays": "拔除 iPod。它的檔案已更新，如果有 Rockbox 的開機載入程式，它會啟動這些檔案。「重新安裝開機載入程式…」會把它換成 RockWheel 的開機載入程式；如果啟動的是 Apple 的軟體，也會把 RockWheel 的開機載入程式裝進去。",
  "descriptionUnread": {
   "mac": "Finder 會把這台 iPod 顯示為 120 GB 的機型：這次 RockWheel 沒能讀到 iPod 對自身的描述。要修正，請以 Apple 的磁碟模式重新連接它並執行 RockWheel。",
   "windows": "iTunes 會把這台 iPod 顯示為 120 GB 的機型：這次 RockWheel 沒能讀到 iPod 對自身的描述。要修正，請以 Apple 的磁碟模式重新連接它，執行 RockWheel，並在 Windows 詢問時允許。",
   "linux": "Finder 和 iTunes 會把這台 iPod 顯示為 120 GB 的機型：這次 RockWheel 沒能讀到 iPod 對自身的描述。要修正，請以 Apple 的磁碟模式重新連接它，執行 RockWheel，並在系統詢問時輸入密碼。"
  },
  "descriptionUnsaved": {
   "mac": "Finder 會把這台 iPod 顯示為 120 GB 的機型：RockWheel 沒能儲存 iPod 對自身的描述。",
   "windows": "iTunes 會把這台 iPod 顯示為 120 GB 的機型：RockWheel 沒能儲存 iPod 對自身的描述。",
   "linux": "Finder 和 iTunes 會把這台 iPod 顯示為 120 GB 的機型：RockWheel 沒能儲存 iPod 對自身的描述。"
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod 還需要 {short_mb} MB 可用空間",
   "text": {
    "mac": "請釋放一些空間（在 Finder 中移除幾張專輯），然後再試一次。iPod 上未更改任何內容。",
    "windows": "請釋放一些空間（在 iTunes 中移除幾張專輯），然後再試一次。iPod 上未更改任何內容。",
    "linux": "騰出一些空間（從 iPod 刪除一些音樂）後再試一次。iPod 上未更改任何內容。"
   }
  },
  "download": {
   "head": "無法下載 RockWheel",
   "text": "請檢查網際網路連線，然後按「繼續」。"
  },
  "damaged": {
   "head": "下載的檔案已損毀",
   "text": "檢查碼不相符，因此未拷貝任何內容。請稍後再試一次。"
  },
  "unknown_bootloader": {
   "head": "開機載入程式不是預期的那個",
   "text": "這個版本的開機載入程式不是本 App 認得的。未拷貝任何內容。"
  },
  "missing": {
   "head": "那個檔案夾中沒有適用於這部 iPod 的 RockWheel",
   "text": "請選擇 RockWheel 的版本檔案夾，或含有 rockbox.zip 的建置檔案夾。"
  },
  "no_build": {
   "head": "此版本沒有適用於這部 iPod 的 RockWheel",
   "text": "請從含有適用於這部 iPod 的 RockWheel 的檔案夾安裝，或等待包含它的版本。未更改任何內容。"
  },
  "archive": {
   "head": "無法讀取這些檔案",
   "text": "韌體壓縮檔已損毀，或不是適用於這部 iPod 的 RockWheel。未拷貝任何內容。"
  },
  "files": {
   "head": "無法讀取這些檔案",
   "text": "請拷貝報告以回報問題。"
  },
  "no_ipod": {
   "head": "iPod 未連接",
   "text": "請連接它，然後按「繼續」。"
  },
  "no_volume": {
   "head": "找不到 iPod 的音樂卷宗",
   "text": "請稍候片刻，或拔除 iPod 後重新連接，然後按「繼續」。"
  },
  "more_than_one": {
   "head": "連接了不只一部 iPod",
   "text": "請只留下要安裝的那一部。"
  },
  "mac_formatted": {
   "head": {
    "mac": "這部 iPod 已格式化為 Mac 格式",
    "windows": "這部 iPod 未格式化為 Windows 格式"
   },
   "text": {
    "mac": "RockWheel 需要 Windows 格式（FAT32）。請返回並選擇「清除並安裝 RockWheel…」來更改。未更改任何內容。",
    "windows": "RockWheel 需要 Windows 格式（FAT32）。請在這台電腦的 iTunes 中回復 iPod：這會將它格式化為 FAT32，並抹除它。未更改任何內容。",
    "linux": "RockWheel 需要 Windows 格式（FAT32），而 Linux 版的這個 App 目前還無法變更格式。請在 Windows 電腦的 iTunes 中回復 iPod，或在 Mac 上用 RockWheel 變更格式。未更改任何內容。"
   }
  },
  "erase_failed": {
   "head": "無法清除 iPod",
   "text": "新格式沒有寫入：iPod 維持原樣，仍為 Mac 格式，音樂也還在。請重新連接後再試一次。"
  },
  "erase_half": {
   "head": "iPod 只清除了一半",
   "text": "它的磁碟上現在沒有任何一種完整的格式。請在 Finder 中回復：選擇 iPod 並按一下「回復 iPod」，它會重新取得 Apple 的軟體和 Mac 格式。然後再次執行 RockWheel。如果 Finder 看不到 iPod，請先讓它進入磁碟模式：按住 Menu 和 Select 直到它重新開機，再按住 Select 和 Play。"
  },
  "format_failed": {
   "head": "無法格式化 iPod",
   "text": "它已被清除，但新的音樂卷宗無法寫入。請在 Finder 中回復：選擇 iPod 並按一下「回復 iPod」。然後再次執行 RockWheel。"
  },
  "erase_not_seen": {
   "head": "Mac 沒有偵測到 iPod 的新格式",
   "text": "iPod 已被清除並格式化為 Windows 格式，Apple 的軟體仍能在上面啟動。請拔除後重新連接，再執行 RockWheel：安裝會從那裡繼續。RockWheel 安裝好後，請將 iPod 與 Finder 同步以找回音樂。"
  },
  "convert_refused": {
   "head": "RockWheel 無法更改這部 iPod 的格式",
   "text": "它的磁碟配置與 RockWheel 對 iPod Video、photo 或 classic 預期的不同，因此沒有清除任何內容。請拷貝報告以提交 issue。"
  },
  "not_supported": {
   "head": "不支援這部 iPod",
   "text": "RockWheel 可在 iPod Video（第 5 代和第 5.5 代）、iPod photo 和 iPod classic 上執行。未更改任何內容。"
  },
  "not_supported_layout": {
   "head": "不支援這部 iPod",
   "text": {
    "mac": "RockWheel 可在 iPod Video（第 5 代和第 5.5 代）和 iPod photo 上執行，而這部 iPod 的磁碟配置與它們不同。如果它是其中之一，請在 Finder 中回復它（這會將它抹除），然後安裝 RockWheel。未更改任何內容。",
    "windows": "RockWheel 可在 iPod Video（第 5 代和第 5.5 代）和 iPod photo 上執行，而這部 iPod 的磁碟配置與它們不同。如果它是其中之一，請在 iTunes 或 Apple Devices 中回復它（這會將它抹除），然後安裝 RockWheel。未更改任何內容。",
    "linux": "RockWheel 適用於 iPod Video（第 5 代和第 5.5 代）和 iPod photo，而這台 iPod 的磁碟配置與它們不同。如果它是其中之一，請在 Mac 的 Finder 或 PC 的 iTunes 中回復它（這會清除它），然後安裝 RockWheel。未更改任何內容。"
   }
  },
  "old_firmware": {
   "head": "這部 iPod 需要先安裝 Apple 最新的軟體",
   "text": {
    "mac": "它的 Apple 軟體是 {has}，而 RockWheel 需要 {needs}。請在 Finder 中選擇 iPod 並按一下「更新」，不要按「回復」：更新會保留你的音樂。然後再次執行 RockWheel。未更改任何內容。",
    "windows": "它的 Apple 軟體是 {has}，而 RockWheel 需要 {needs}。請在 iTunes 中選擇 iPod 並按一下「更新」，不要按「回復」：更新會保留你的音樂。然後再次執行 RockWheel。未更改任何內容。",
    "linux": "它的 Apple 軟體是 {has}，而 RockWheel 需要 {needs}。請在 Mac 的 Finder 或 PC 的 iTunes 中選擇 iPod 並按一下「更新」，不要按「回復」：更新會保留你的音樂。然後再次執行 RockWheel。未更改任何內容。"
   },
   "classicWhy": "請在安裝 RockWheel 之前更新它：之後再更新會移除 RockWheel 的開機載入程式。"
  },
  "unreadable": {
   "head": "無法讀取 iPod",
   "text": "請重新連接它，然後按「繼續」。"
  },
  "not_allowed": {
   "head": "密碼未被接受",
   "text": {
    "mac": "讀取和準備 iPod 的磁碟需要管理者密碼。未更改任何內容。",
    "windows": "讀取和準備 iPod 的磁碟需要管理者密碼。未更改任何內容。",
    "linux": "讀取和準備 iPod 的磁碟需要管理者密碼。未更改任何內容。如果你還沒有為這個帳號設定密碼（例如新的 Steam Deck），請打開 Konsole 並輸入 passwd。"
   }
  },
  "no_password": {
   "head": "系統無法要求輸入你的密碼",
   "text": "打開 iPod 的磁碟需要你的密碼。在 Steam Deck 上請先設定一個：打開 Konsole 並輸入 passwd。然後再試一次。未更改任何內容。"
  },
  "no_udisks": {
   "head": "RockWheel 需要 udisks2",
   "text": "它透過 udisks2 找到並打開 iPod，但這台電腦上沒有執行 udisks2。請安裝你系統的 udisks2 套件，或在終端機中用指令碼安裝 RockWheel。"
  },
  "no_bootloader_file": {
   "head": "這些檔案無法準備新的 iPod",
   "text": "首次安裝需要版本中適用於這部 iPod 的開機載入程式。請選擇版本檔案夾，或安裝最新版本。未更改任何內容。"
  },
  "prepare_refused": {
   "head": "無法準備 iPod",
   "text": "它的韌體配置與預期不符。請拷貝報告以回報問題。未更改任何內容。"
  },
  "restore_ipod": {
   "head": "RockWheel 無法安裝到這部 iPod 的韌體上",
   "text": {
    "mac": "它的韌體分割區的配置方式無法被安裝程式安全地更改，因此未更改任何內容。在 Finder 中回復 iPod 會重新配置：選擇它並按一下「回復 iPod」。這會抹除 iPod，並移除其他 App 對它上面的 Apple 軟體所做的更改；之後請重新同步你的音樂。然後安裝 RockWheel。",
    "windows": "它的韌體分割區的配置方式無法被安裝程式安全地更改，因此未更改任何內容。在 iTunes 或 Apple Devices 中回復 iPod 會重新配置。這會抹除 iPod，並移除其他 App 對它上面的 Apple 軟體所做的更改；之後請重新同步你的音樂。然後安裝 RockWheel。",
    "linux": "它的韌體分割區配置方式讓安裝程式無法安全變更，因此未更改任何內容。在 Mac 的 Finder 或 PC 的 iTunes 中回復 iPod 會重新配置。這會清除 iPod，並移除其他 App 對其上 Apple 軟體所做的變更；之後請把音樂放回去。然後安裝 RockWheel。"
   }
  },
  "cut_short": {
   "head": "上次安裝被中斷",
   "text": {
    "mac": "這台電腦上保留的那次安裝所更改內容的拷貝已損毀或遺失，因此 RockWheel 無法完成或復原它。iPod 的韌體可能只更改了一半：請在 Finder 中回復 iPod（選擇它並按一下「回復 iPod」；這會將它抹除），然後安裝 RockWheel。",
    "windows": "這台電腦上保留的那次安裝所更改內容的拷貝已損毀或遺失，因此 RockWheel 無法完成或復原它。iPod 的韌體可能只更改了一半：請在 iTunes 或 Apple Devices 中回復 iPod（這會將它抹除），然後安裝 RockWheel。",
    "linux": "這台電腦上關於那次安裝所做變更的副本已損毀或遺失，因此 RockWheel 無法完成或復原它。iPod 的韌體可能只改了一半：請在 Mac 的 Finder 或 PC 的 iTunes 中回復 iPod（這會清除它），然後安裝 RockWheel。"
   }
  },
  "backup": {
   "head": "RockWheel 無法保留備份",
   "text": "它會先在這台電腦上保留一份所更改內容的拷貝，但未能做到。未更改任何內容。"
  },
  "backup_room": {
   "head": "這台電腦上沒有空間存放備份",
   "text": "在更改 iPod 之前，RockWheel 會先在這台電腦上保留一份所更改內容的拷貝，這需要 {short_mb} MB 可用空間。請騰出一些空間，然後按「繼續」。未更改任何內容。"
  },
  "unmount": {
   "head": "iPod 正在使用中",
   "text": "{by, select, none {請關閉 iPod 上開啟的所有視窗，然後按「繼續」。未更改任何內容。} other {{by} 正在使用 iPod。請結束它，然後按「繼續」。未更改任何內容。}}"
  },
  "rolled_back": {
   "head": "無法準備 iPod",
   "text": "寫入的內容讀回時不一致，因此 RockWheel 已將 iPod 還原成原樣。請重新連接它，然後按「繼續」再試一次。"
  },
  "restore_failed": {
   "head": "iPod 只準備了一半",
   "text": "RockWheel 已在這台電腦上保留它更改的內容。請重新連接 iPod 並按「繼續」：它會先完成或還原這次更改。如果在此期間 iPod 無法啟動，它的磁碟模式仍可使用：在它重新啟動時按住中央按鈕和 Play。"
  },
  "backup_copy": {
   "head": "RockWheel 無法保留它的備份",
   "text": "iPod 的備份無法拷貝到 App 自己的檔案夾，因此留在報告所說的位置。請拷貝報告以回報問題。"
  },
  "fda_refused": {
   "head": "macOS 仍拒絕存取 iPod 的磁碟",
   "text": "「完整磁碟取用權限」已開啟，但 macOS 仍不允許 RockWheel 存取 iPod 的磁碟。請拷貝報告以回報問題。未更改任何內容。"
  },
  "prepare_failed": {
   "head": "無法準備 iPod",
   "text": "iPod 上未更改任何內容。「詳細資訊」中說明了原因；按「繼續」再試一次，若再次發生，請拷貝報告。"
  },
  "check_unknown": {
   "head": "無法讀取 iPod 的磁碟",
   "text": "請重新連接 iPod，然後按「繼續」。未更改任何內容。"
  },
  "check_failed": {
   "head": "無法檢查 iPod",
   "text": "請重新連接 iPod，然後按「繼續」。未更改任何內容。"
  },
  "ipod_changed": {
   "head": "iPod 已更換",
   "text": "請只連接你一開始使用的那部 iPod，然後再試一次。"
  },
  "write": {
   "head": "拷貝已停止",
   "text": "請重新連接 iPod 並按「繼續」：更新會從這裡繼續。在此之前，iPod 會啟動先前的版本。"
  },
  "full": {
   "head": "iPod 已滿",
   "text": "請釋放一些空間，然後按「繼續」。在此之前，iPod 會啟動先前的版本。"
  },
  "read": {
   "head": "無法讀回拷貝",
   "text": "請重新連接 iPod，然後按「繼續」再次檢查。"
  },
  "remount": {
   "head": "無法檢查拷貝",
   "text": "{by, select, none {請關閉 iPod 上開啟的所有 Finder 視窗，然後按「繼續」。} other {{by} 正在使用 iPod。請結束它，然後按「繼續」。}}",
   "lost": "RockWheel 為檢查而卸載 iPod 的音樂卷宗後，該卷宗沒有再次裝載。請重新連接 iPod，然後按「繼續」再次檢查拷貝。",
   "otherDisk": "iPod 的卷宗出現在一個 RockWheel 無法確認是這部 iPod 的磁碟上，因此沒有從中讀取任何內容。請只連接你一開始使用的那部 iPod，然後按「繼續」。",
   "busy": "iPod 的卷宗仍在使用中，因此無法為檢查而卸載，macOS 也沒有說明是什麼在使用它。請結束可能正在使用 iPod 的 App，然後按「繼續」。"
  },
  "mismatch": {
   "head": "拷貝兩次都不一致",
   "text": "一個檔案重新寫入後讀回時仍不一致。iPod 的磁碟可能有問題：請拷貝報告以回報問題，然後按「繼續」再試一次。"
  },
  "generic": {
   "head": "發生問題",
   "text": "請拷貝報告以回報問題。"
  },
  "afterErase": "iPod 已被清除，現在是 Windows 格式；Apple 的軟體仍能在上面啟動。按一下「繼續」以安裝 RockWheel。安裝好後，請將 iPod 與 Finder 同步以找回音樂。",
  "erasedNote": "iPod 已被清除，現在是 Windows 格式：RockWheel 安裝好後，請與 Finder 同步以找回音樂。",
  "nothingChanged": "未更改任何內容。",
  "cancelledHead": "密碼對話框已取消",
  "classic_erase_failed": {
   "head": "無法清除 iPod",
   "text": "新的格式沒有生效：iPod 和原來一樣，音樂也在。請重新連接它，然後再試一次。"
  },
  "classic_unfinished": {
   "head": "iPod 改為 Windows 格式的過程沒有完成",
   "text": "iPod 已被清除。請以 Apple 的磁碟模式重新連接它並執行 RockWheel：它會再格式化 iPod 一次。不要在 Windows 中格式化它。"
  },
  "classic_damaged": {
   "head": "無法把 iPod 的磁碟恢復原狀",
   "text": "iPod 已被清除。請在 Finder 或 iTunes 中回復它：這會重新格式化它，同步後音樂會回來。請拷貝報告以提交 issue。"
  },
  "classic_not_seen": {
   "head": "電腦沒有看到 iPod 的新格式",
   "text": "iPod 已被清除並格式化為 Windows 格式。請拔除它，以 Apple 的磁碟模式重新連接並執行 RockWheel：它會從那裡繼續安裝。"
  },
  "remove_failed": {
   "head": "無法移除 RockWheel",
   "text": "未更改任何內容。「詳細資訊」中說明了原因。"
  },
  "remove_damaged": {
   "head": "iPod 的韌體分割區可能已損壞",
   "text": "寫入的內容讀回時不一致，舊的內容也無法放回。請在 Finder 或 iTunes 中回復 iPod：這會清除它，同步後音樂會回來。請拷貝報告以提交 issue。"
  },
  "remove_nothing": {
   "head": "這台 iPod 上沒有 RockWheel 的開機載入程式",
   "text": "它已經在啟動 Apple 的軟體。未更改任何內容。"
  }
 },
 "stopped": {
  "head": "已停止",
  "text": "更新尚未完成。完成之前，iPod 會啟動先前的版本。下次 App 會建議完成它。",
  "textEarly": "iPod 上未更改任何內容。"
 },
 "copyReport": "拷貝報告",
 "copied": "已拷貝",
 "continueButton": "繼續",
 "finishButton": "完成更新",
 "back": "返回",
 "details": "詳細資訊",
 "fda": {
  "head": "允許 RockWheel 存取 iPod 的磁碟",
  "text": "即使輸入了你的密碼，macOS 也不允許 RockWheel 讀取或準備 iPod 的磁碟。它需要一次「完整磁碟取用權限」：",
  "steps": [
   "打開「系統設定」›「隱私權與安全性」›「完整磁碟取用權限」。",
   "開啟 RockWheel。如果它不在列表中，請用 + 加入：它在「應用程式」中。",
   "如果 macOS 要求結束 RockWheel，請允許，然後再次打開它。",
   "按「再試一次」。"
  ],
  "open": "打開系統設定",
  "again": "再試一次",
  "note": "RockWheel 只將它用於 iPod 的磁碟。之後你可以再次關閉此權限。"
 },
 "options": {
  "head": "選項",
  "games": {
   "title": "額外遊戲",
   "text": "來自 Rockbox 的八款遊戲，位於「額外功能」›「遊戲」，每次更新都會保持最新。",
   "always": "{games}始終都在。",
   "pendingOn": "安裝或更新時會加入額外遊戲。",
   "pendingOff": "安裝或更新時會移除額外遊戲。",
   "pendingAdd": "{n, plural, other {安裝或更新時會加入{games}。}}",
   "pendingDrop": "{n, plural, other {安裝或更新時會移除{games}。}}",
   "noIpod": "請連接 iPod 以進行選擇。",
   "noGames": "最新版本沒有適用於這部 iPod 的額外遊戲。",
   "names": {
    "2048": "2048",
    "bubbles": "泡泡",
    "clix": "Clix",
    "reversi": "黑白棋",
    "rockblox": "Rockblox",
    "sokoban": "倉庫番",
    "spacerocks": "Space Rocks",
    "sudoku": "數獨",
    "brickmania": "打磚塊",
    "solitaire": "接龍",
    "jewels": "寶石",
    "minesweeper": "踩地雷",
    "blackjack": "二十一點"
   }
  },
  "folders": {
   "title": "播放列表檔案夾",
   "text": {
    "mac": "Finder 不會將播放列表檔案夾同步到這部 iPod。請從「音樂」帶過來，它們會在下次同步後出現。",
    "windows": "iTunes 不會將播放列表檔案夾同步到這部 iPod。請從 iTunes 帶過來，它們會在下次同步後出現。"
   },
   "more": {
    "mac": "更改檔案夾後，請再帶過來一次。只有檔案夾的名稱及其中有哪些播放列表會傳到 iPod。",
    "windows": "更改檔案夾後，請再帶過來一次。只有檔案夾的名稱及其中有哪些播放列表會傳到 iPod。"
   },
   "hint": {
    "mac": "macOS 會詢問一次是否允許 RockWheel 讀取你在「音樂」中的播放列表。",
    "windows": "需要從 Apple 網站下載的 iTunes：Microsoft Store 中的版本無法讀取。"
   },
   "go": {
    "mac": "從「音樂」帶過來",
    "windows": "從 iTunes 帶過來"
   },
   "reading": {
    "mac": "正在讀取你在「音樂」中的播放列表⋯",
    "windows": "正在讀取你在 iTunes 中的播放列表⋯"
   },
   "done": "{folders, plural, other {已將 # 個檔案夾（共含 {playlists, plural, other {# 個播放列表}}）傳到 iPod。它們會在下次同步後出現。}}",
   "none": {
    "mac": "「音樂」中沒有播放列表檔案夾，因此未寫入任何內容：iPod 會保留已有的檔案夾。如果「音樂」剛打開，請等資料庫載入後再試一次。",
    "windows": "iTunes 中沒有播放列表檔案夾，因此未寫入任何內容：iPod 會保留已有的檔案夾。如果 iTunes 剛打開，請等資料庫載入後再試一次。"
   },
   "needsRockWheel": "請先安裝 RockWheel，因為這些檔案夾會放入 iPod 上它自己的檔案夾中。",
   "openAutomation": "打開系統設定",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel 未獲准讀取「音樂」。請在「系統設定」›「隱私權與安全性」›「自動化」中，開啟 RockWheel 下的「音樂」，然後再試一次。未寫入任何內容。",
     "windows": "iTunes 拒絕了要求。未寫入任何內容。"
    },
    "no_answer": {
     "mac": "「音樂」沒有回應。請打開「音樂」，關閉它顯示的任何視窗，然後再試一次。未寫入任何內容。",
     "windows": "iTunes 沒有回應。請打開 iTunes，關閉它顯示的任何視窗，然後再試一次。未寫入任何內容。"
    },
    "no_itunes": "無法連線到 iTunes。請從 Apple 網站安裝 iTunes（Microsoft Store 中的版本無法讀取），打開它一次，然後再試一次。未寫入任何內容。",
    "unreadable": {
     "mac": "無法讀取「音樂」的回覆。未寫入任何內容。",
     "windows": "無法讀取 iTunes 的回覆。未寫入任何內容。"
    },
    "failed": {
     "mac": "讀取「音樂」中的播放列表失敗。未寫入任何內容。",
     "windows": "讀取 iTunes 中的播放列表失敗。未寫入任何內容。"
    },
    "no_rockwheel": "請先安裝 RockWheel：這些檔案夾會放入 iPod 上它自己的檔案夾中。未寫入任何內容。",
    "no_ipod": "請連接 iPod，然後再試一次。未寫入任何內容。",
    "more_than_one": "連接了不只一部 iPod。請只留下一部，然後再試一次。未寫入任何內容。",
    "mac_formatted": "這部 iPod 需要先使用 Windows 格式（FAT32）。未寫入任何內容。",
    "no_volume": "找不到 iPod 的音樂卷宗。請稍候片刻，然後再試一次。未寫入任何內容。",
    "ipod_changed": "讀取播放列表時 iPod 有所變更。請重新連接它，然後再試一次。未寫入任何內容。",
    "write": "無法將檔案夾寫入 iPod。請重新連接它，然後再帶過來一次。",
    "generic": "發生問題。未寫入任何內容。"
   }
  },
  "covers": {
   "title": "封面",
   "line": {
    "awaitingSync": "封面尚未同步。請同步 iPod。",
    "waiting": "{n, plural, other {# 個封面尚未同步。請再次同步。}}",
    "cantShow": "{n, plural, =1 {1 個封面無法在 iPod 上顯示。按一下下方的按鈕，製作一個它能顯示的拷貝。} other {# 個封面無法在 iPod 上顯示。按一下下方的按鈕，製作它能顯示的拷貝。}}",
    "noArtwork": {
     "mac": "{n, plural, other {# 首歌曲在「音樂」中沒有封面。請在「音樂」中加入封面，然後同步。}}",
     "windows": "{n, plural, other {# 首歌曲在 iTunes 中沒有封面。請在 iTunes 中加入封面，然後同步。}}",
     "linux": "{n, plural, other {# 首歌曲在你用來同步的 App 中沒有封面。請在該 App 中加入封面，然後同步。}}"
    },
    "blurry": "部分封面在主選單中看起來模糊。請在 iPod 上選擇「重建同步的封面」，然後同步。",
    "allFine": "所有封面都已在 iPod 上。"
   },
   "go": "為手動加入的歌曲製作封面",
   "goCount": "{n, plural, other {為 # 首手動加入的歌曲製作封面}}",
   "synced": "同步的歌曲從你的電腦取得封面。",
   "allSynced": "這部 iPod 上的歌曲都是同步的。它們的封面來自你的電腦。"
  },
  "extcovers": {
   "hint": "圖片來自歌曲本身，或來自歌曲旁邊的 cover.jpg 或 folder.jpg。",
   "stop": "停止",
   "stopping": "正在停止⋯",
   "reading": "正在讀取 iPod 上的歌曲⋯",
   "readingCount": "正在讀取 iPod 上的歌曲⋯ {done}/{total}",
   "making": "正在製作封面⋯ {done}/{total}",
   "writing": "正在將封面寫入 iPod⋯",
   "done": "{n, plural, other {已將 # 個封面寫入 iPod。}}",
   "leftOut": "{n, plural, other {有 # 個放不下。iPod 會自己製作它能製作的。}}",
   "clashing": "{n, plural, other {有 # 張圖片留給 iPod 自己製作：每張的開頭和結尾都與另一張相同，iPod 會把它們弄混。}}",
   "undecodable": "{n, plural, other {有 # 張圖片無法讀取。}}",
   "eject": "退出 iPod，它更新資料庫後封面就會出現。",
   "noPictures": "手動加入的歌曲都沒有圖片，歌曲裡和旁邊都沒有。",
   "allKnown": "iPod 已經有所有手動加入的歌曲的封面。",
   "knownRest": "其餘的 iPod 已經有了。",
   "unreadable": "無法讀取這些歌曲的圖片。未寫入任何內容。",
   "noRoom": "iPod 上沒有空間放封面。請騰出一些空間後再試。未寫入任何內容。",
   "stopped": "已停止。未寫入任何內容。",
   "needsRockWheel": "請先安裝 RockWheel，因為封面會放入 iPod 上它自己的檔案夾中。",
   "errors": {
    "older": "請先更新 RockWheel：這部 iPod 上的版本不接受來自電腦的封面。未寫入任何內容。",
    "read": "無法讀取 iPod 上的歌曲。請重新連接它，然後再試。未寫入任何內容。",
    "not_allowed": "macOS 不允許 RockWheel 讀取 iPod：請在「系統設定」›「隱私權與安全性」›「檔案和檔案夾」›「RockWheel」›「可移除式卷宗」中允許。未寫入任何內容。",
    "not_allowed_old": "macOS 不允許 RockWheel 讀取 iPod：請在「系統偏好設定」›「安全性與隱私」›「隱私權」›「檔案和檔案夾」›「RockWheel」›「可移除式卷宗」中允許。未寫入任何內容。",
    "write": "無法將封面寫入 iPod。請重新連接它，然後再試。"
   }
  },
  "damaged": {
   "title": "已損毀的檔案",
   "none": "iPod 沒有發現任何已損毀的檔案。",
   "songs": "{n, plural, other {# 首歌曲已損毀。}}",
   "albums": "{n, plural, other {# 張專輯的封面已損毀。}}",
   "both": "{songs, plural, other {# 首歌曲}}和{albums, plural, other {# 張專輯的封面}}已損毀。",
   "pictures": "{n, plural, other {iPod 無法讀取 # 張圖片。}}",
   "review": "檢視⋯",
   "under": {
    "mac": "RockWheel 會從 iPod 每次連接時寫下的記錄檔中找出已損毀的檔案。這份列表只保存在這台 Mac 上。",
    "windows": "RockWheel 會從 iPod 每次連接時寫下的記錄檔中找出已損毀的檔案。這份列表只保存在這台電腦上。",
    "linux": "RockWheel 會從 iPod 每次連接時寫下的記錄檔中找出已損毀的檔案。這份列表只保存在這台電腦上。"
   }
  },
  "language": {
   "title": "語言",
   "automatic": "自動：{language}"
  }
 },
 "logs": {
  "head": "傳送 iPod 的記錄檔",
  "sub": "RockWheel 會把 iPod 上的這些檔案放進「下載」檔案夾中的一個 zip。zip 由你自己透過電子郵件或在 GitHub 上傳送。",
  "what": {
   "health": "錯誤、電池、睡眠和處理器速度",
   "crash": "當機和凍結",
   "accessory": "iPod 與汽車、底座或遙控器之間的訊息",
   "drive": "磁碟的型號和功能，不含序號",
   "older": "{name} 的較早項目"
  },
  "tooBig": "超過 1 MB，已略去",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "約 {size}",
  "hide": "略去歌曲名稱和路徑",
  "named": "{n, plural, =0 {沒有任何一行含有歌曲、專輯或檔案的名稱。} other {有 # 行含有歌曲、專輯或檔案的名稱。名稱會變成 <song 1>、<album 1> 等。}}",
  "car": "iPod 與汽車之間的訊息中的名稱也會略去。",
  "githubHides": "用於 GitHub 時一律略去歌曲名稱和路徑。",
  "note": "發生了什麼事？（選填）",
  "notePublic": "在 GitHub 上，你的備註是公開的。它會成為 issue 的標題和內文。",
  "placeholder": "例如：打開 Cover Flow 時 iPod 凍結了。",
  "preview": "顯示要傳送的內容",
  "legend": "反白的字詞代替了名稱。其餘內容與 iPod 寫下的完全相同。",
  "legendRaw": "這與 iPod 寫下的完全相同。",
  "ways": "電子郵件只會寄給 RockWheel 的作者。GitHub 上的 issue 及其中的記錄檔任何人都能看到。",
  "cancel": "取消",
  "github": "在 GitHub 上開啟 issue",
  "email": "製作電子郵件",
  "done": "完成",
  "reading": "正在讀取 iPod 上的記錄檔⋯",
  "busy": "請等 RockWheel 處理完 iPod，然後再試一次。",
  "readFailed": "無法從 iPod 讀取記錄檔。請重新連接它，然後再試一次。",
  "none": "這台 iPod 還沒有記錄檔。",
  "saveFailed": "無法將 zip 儲存到「下載」檔案夾。",
  "saved": "{hidden, select, yes {{zip} 已在「下載」中，略去了歌曲名稱和路徑。} other {{zip} 已在「下載」中，記錄檔與 iPod 寫下的完全相同。}}",
  "mail": {
   "head": "你的電子郵件已準備好",
   "composed": {
    "mac": "「郵件」中有一封寄給 RockWheel 作者的新郵件，附有 zip 和你的備註。請檢查郵件，然後在「郵件」中按一下「傳送」。",
    "windows": "你的郵件程式中有一封寄給 RockWheel 作者的新郵件，附有 zip 和你的備註。請檢查郵件，然後傳送。"
   },
   "composedNote": "你的郵件程式中有一封寄給 RockWheel 作者的新郵件，附有你的備註。請檢查郵件，然後傳送。",
   "ifMissing": "如果郵件中沒有 zip，請從「下載」檔案夾把它拖進去。",
   "dragIn": "請從「下載」檔案夾把 zip 拖到郵件中。",
   "anyAccount": "你也可以從任何電子郵件帳號把 zip 寄到 {address}。",
   "noApp": "沒有開啟任何郵件程式。請從任何電子郵件帳號把 zip 寄到 {address}。"
  },
  "issue": {
   "head": "在 GitHub 上完成 issue",
   "opened": "瀏覽器中已開啟一個新的 issue。你的備註、iPod 的型號和兩個版本都已填好。",
   "noBrowser": "瀏覽器沒有開啟。請在 {address} 建立一個 issue，然後把 zip 拖到它的內文中。",
   "steps": [
    "如有要求，請登入 GitHub。",
    "把 zip 從「下載」檔案夾拖到 issue 的內文中。",
    "按一下 Create。"
   ],
   "publicHead": "issue 是公開的。",
   "public": "任何人都能看到它和其中的記錄檔，因此用於 GitHub 時一律略去歌曲名稱和路徑。"
  }
 },
 "report": {
  "head": "iPod 上已損毀的檔案",
  "sub": "{since, select, none {修好一個檔案後，它會在 iPod 下次更新資料庫後從這份列表中消失。} other {這些是 iPod 自 {since} 以來發現的。修好一個檔案後，它會在 iPod 下次更新資料庫後從這份列表中消失。}}",
  "synced": "已同步",
  "syncedSongs": "{n, plural, other {# 首已同步的歌曲}}",
  "how": "{how, select, before {在發出聲音前停止} after {開始播放後停止} other {無法讀取其標籤}}",
  "now": "{now, select, gone {之後已刪除} other {之後已替換}}",
  "picture": "{p, select, folder {檔案夾的圖片} other {歌曲內的圖片}}",
  "frozeFile": "一個 {size} 的 {format} 檔案",
  "songs": "{n, plural, other {# 首歌曲}}",
  "songsNamed": "{n, plural, other {提到名稱的 # 首歌曲}}",
  "allOf": "{n, plural, =1 {檔案夾中唯一的歌曲} other {檔案夾中全部 # 首歌曲}}",
  "ofIts": "檔案夾中 {total, plural, other {# 首歌曲}}中的 {n} 首",
  "more": {
   "songs": "{n, plural, other {再顯示 # 首歌曲}}",
   "files": "{n, plural, other {再顯示 # 個檔案}}",
   "albums": "{n, plural, other {再顯示 # 張專輯}}",
   "pictures": "{n, plural, other {再顯示 # 張圖片}}"
  },
  "named": {
   "plays": "{n, plural, other {iPod 每次只提到幾首歌曲的名稱，因此另外 # 次失敗的播放沒有名稱。}}",
   "albums": "{total, plural, =1 {iPod 提到了 # 張專輯中 {n} 張的名稱。重建一次即可修好。} other {iPod 提到了 # 張專輯中前 {n} 張的名稱。重建一次即可全部修好。}}",
   "some": "{total, plural, other {iPod 提到了 # 個中的 {n} 個。它每次只提到幾個。請修好這些並退出 iPod。等它更新資料庫後再連接，就能看到接下來的那些。}}",
   "list": "{total, plural, other {iPod 的列表提到了 # 個中的 {n} 個。修好這些後，下次更新資料庫會列出其餘的。}}"
  },
  "groups": {
   "left_out": {
    "title": "未收入資料庫的歌曲",
    "text": "{n, plural, =1 {iPod 無法讀取這首歌曲的標籤，因此不會在「音樂」中顯示它。它是未經同步拷貝到 iPod 上的。} other {iPod 無法讀取這些歌曲的標籤，因此不會在「音樂」中顯示它們。它們是未經同步拷貝到 iPod 上的。}}",
    "advice": "請用完好的拷貝替換它，或刪除該檔案。iPod 會在下次更新資料庫時重新讀取。"
   },
   "not_played": {
    "title": "無法播放的歌曲",
    "text": "{n, plural, =1 {由於檔案中有錯誤，iPod 無法播放這首歌曲。} other {由於檔案中有錯誤，iPod 無法播放這些歌曲。}}",
    "advice": {
     "mac": "{has, select, synced {請在這台 Mac 上的「音樂」中播放這首歌曲。如果在那裡也無法播放，表示歌曲本身已損毀，請在「音樂」中替換它並同步。如果能播放，請傳送 iPod 的記錄檔。} sideloaded {請用完好的拷貝替換它，或刪除該檔案。} other {請在這台 Mac 上的「音樂」中播放一首已同步的歌曲。如果在那裡也無法播放，表示歌曲本身已損毀，請在「音樂」中替換它並同步。如果能播放，請傳送 iPod 的記錄檔。手動加入的檔案請用完好的拷貝替換，或將其刪除。}}",
     "windows": "{has, select, synced {請在這台電腦上的 iTunes 中播放這首歌曲。如果在那裡也無法播放，表示歌曲本身已損毀，請在 iTunes 中替換它並同步。如果能播放，請傳送 iPod 的記錄檔。} sideloaded {請用完好的拷貝替換它，或刪除該檔案。} other {請在這台電腦上的 iTunes 中播放一首已同步的歌曲。如果在那裡也無法播放，表示歌曲本身已損毀，請在 iTunes 中替換它並同步。如果能播放，請傳送 iPod 的記錄檔。手動加入的檔案請用完好的拷貝替換，或將其刪除。}}",
     "linux": "{has, select, synced {請在你用來同步的 App 中播放這首歌曲。如果在那裡也無法播放，表示歌曲本身已損毀，請在那裡替換它並同步。如果能播放，請傳送 iPod 的記錄檔。} sideloaded {請用完好的拷貝替換它，或刪除該檔案。} other {請在你用來同步的 App 中播放一首已同步的歌曲。如果在那裡也無法播放，表示歌曲本身已損毀，請在那裡替換它並同步。如果能播放，請傳送 iPod 的記錄檔。手動加入的檔案請用完好的拷貝替換，或將其刪除。}}"
    }
   },
   "froze": {
    "title": "讓 iPod 凍結的檔案",
    "text": "{n, plural, =1 {iPod 在讀取這個檔案的標籤時凍結或重新啟動。現在它會把這個檔案排除在資料庫之外，直到檔案有所變更。} other {iPod 在讀取這些檔案的標籤時凍結或重新啟動。現在它會把它們排除在資料庫之外，直到它們有所變更。}}",
    "advice": "請用完好的拷貝替換它，或刪除該檔案。"
   },
   "noise": {
    "title": "同步的封面已損毀的專輯",
    "text": "{n, plural, =1 {為這張專輯同步到 iPod 的部分封面已損毀。iPod 如有某個封面的其他完好拷貝就會顯示它，否則不顯示封面。} other {為這些專輯同步到 iPod 的部分封面已損毀。iPod 如有某個封面的其他完好拷貝就會顯示它，否則不顯示封面。}}",
    "advice": "請在 iPod 上選擇「重建同步的封面」，然後同步。這次同步會重新拷貝每個封面，可能需要一些時間。"
   },
   "cant_show": {
    "title": "iPod 無法顯示的封面",
    "text": "{n, plural, =1 {這首手動加入的歌曲的圖片是 PNG 或漸進式 JPEG，iPod 無法顯示這類圖片。} other {這些手動加入的歌曲的圖片是 PNG 或漸進式 JPEG，iPod 無法顯示這類圖片。}}",
    "advice": "RockWheel 可以製作 iPod 能顯示的拷貝。"
   },
   "pictures": {
    "title": "iPod 無法讀取的圖片",
    "text": "{n, plural, =1 {手動加入的歌曲的這張圖片已損毀，或是 iPod 不讀取的格式。} other {手動加入的歌曲的這些圖片已損毀，或是 iPod 不讀取的格式。}}",
    "advice": "請在影像編輯器中打開這張圖片，然後重新儲存為 JPEG。"
   }
  },
  "unplugged": "{n, plural, =1 {電腦寫入 iPod 後，iPod 有 1 次未經退出就被拔下。請先退出再拔下，因為仍在寫入的檔案可能會損毀。} other {電腦寫入 iPod 後，iPod 有 # 次未經退出就被拔下。請先退出再拔下，因為仍在寫入的檔案可能會損毀。}}",
  "limits": "這份列表只包含 iPod 注意到的內容。MP3 會越過損毀的部分繼續播放，而其他已損毀的歌曲只有在 iPod 播放它們時才會被發現。"
 },
 "lastfm": {
  "send": "將我的播放記錄傳送到 Last.fm",
  "text": {
   "mac": "連接裝有 RockWheel 的 iPod 時，它播放過的歌曲會傳送到你的 Last.fm 帳號。開啟期間，RockWheel 會在選單列中顯示一個圖像。",
   "windows": "連接裝有 RockWheel 的 iPod 時，它播放過的歌曲會傳送到你的 Last.fm 帳號。開啟期間，RockWheel 會在通知區域中顯示一個圖示。"
  },
  "signingIn": "請在瀏覽器中的 Last.fm 頁面上允許 RockWheel，然後回到這裡。",
  "openPage": "再次打開頁面",
  "cancel": "取消",
  "signInFailed": "登入失敗：{error}",
  "failed": "傳送失敗：{error}",
  "loginFailed": "無法更改登入時啟動：{error}",
  "moveFirst": "請先將 RockWheel 移到「應用程式」檔案夾：Last.fm 助手會在登入時從 RockWheel 所在的位置啟動。",
  "move": "移到「應用程式」",
  "moveFailed": "無法移動 RockWheel：{error}",
  "moveDenied": "macOS 不允許 RockWheel 更改「應用程式」檔案夾中的副本。請自行將 RockWheel 拖到那裡，或在「系統設定」›「隱私權與安全性」›「App 管理」中允許，然後再試一次。",
  "moveNotYours": "「應用程式」檔案夾中的 RockWheel 副本屬於其他使用者或 macOS，這個副本無法取代它。請自行將 RockWheel 拖到那裡：Finder 會要求輸入你的密碼。",
  "logKept": "無法清空 iPod 的日誌，因此下次會再次檢查其中的播放記錄；不會重複傳送。",
  "signedIn": "已登入為 {name}",
  "signOut": "登出 Last.fm",
  "atLogin": "登入時啟動",
  "notify": "每次傳送後通知我",
  "notifyOff": "RockWheel Last.fm 的通知已在「系統設定」中關閉",
  "notifyOffOld": "RockWheel Last.fm 的通知已在「系統偏好設定」中關閉",
  "notifyOpen": "打開通知設定",
  "notifyOpenOld": "打開通知偏好設定",
  "stopped": "傳送已停止：在你從這裡啟動或重新登入前，不會傳送任何內容。",
  "start": "啟動",
  "signInAgain": "重新登入",
  "waitingPlays": "{n, plural, other {# 筆播放記錄等待下次傳送。}}",
  "tooOld": "{n, plural, other {# 筆播放記錄超過兩週，Last.fm 不接受。}}",
  "ahead": "{n, plural, other {# 筆播放記錄的日期比這部電腦的時鐘晚一天以上：iPod 的時鐘可能有誤。}}",
  "review": "檢視…",
  "aheadSheet": {
   "head": "日期在未來的播放記錄",
   "text": "這部電腦的時鐘顯示 {now}（{zone}）。iPod 記錄的這些播放時間晚了一天以上，所以 Last.fm 不會接受：它們留在 iPod 的日誌中等待。",
   "logged": "記錄時間",
   "song": "歌曲",
   "setAside": "放到一旁",
   "keep": "繼續等待",
   "note": "放到一旁的記錄不會傳送，副本會保留在這部電腦上。之後請設定 iPod 的時鐘。",
   "needsIpod": "請連接 iPod 以將它們放到一旁。"
  },
  "agent": {
   "waiting": "正在等待 iPod",
   "sending": "正在傳送播放記錄到 Last.fm…",
   "sent": "{n, plural, other {{when}已傳送 # 筆}}",
   "nothing": "{when}：沒有新的可傳送",
   "allSent": "沒有新的播放記錄：全部已傳送（{when}檢查）",
   "when": "{day, select, today {今天 {time}} yesterday {昨天 {time}} other {{date} {time}}}",
   "notSignedIn": "請在 RockWheel 中登入 Last.fm",
   "signInAgain": "Last.fm 要求重新登入",
   "network": "無法連線 Last.fm：稍後重試",
   "dailyLimit": "已達 Last.fm 每日上限：其餘明天傳送",
   "noApi": "此版本無法傳送到 Last.fm",
   "failed": "傳送失敗：請查看 RockWheel",
   "sendNow": "立即傳送",
   "open": "打開 RockWheel…",
   "atLogin": "登入時啟動",
   "quit": "結束",
   "notifySent": "{n, plural, other {已向 Last.fm 傳送 # 筆播放記錄}}",
   "notifySignIn": "Last.fm 要求重新登入：請打開 RockWheel",
   "notifyAllSent": "沒有新的播放記錄：已全部傳送到 Last.fm",
   "busy": "RockWheel 正在處理 iPod：請一分鐘後再試",
   "noIpod": "沒有連接裝有 RockWheel 的 iPod",
   "unreadable": "無法讀取 iPod 的日誌：請稍後再試",
   "notAllowed": "macOS 不允許 RockWheel Last.fm 讀取 iPod：請在「系統設定」›「隱私權與安全性」›「檔案和檔案夾」›「RockWheel Last.fm」›「可移除式卷宗」中允許",
   "notAllowedOld": "macOS 不允許 RockWheel Last.fm 讀取 iPod：請在「系統偏好設定」›「安全性與隱私」›「隱私權」›「檔案和檔案夾」›「RockWheel Last.fm」›「可移除式卷宗」中允許"
  }
 },
 "listenbrainz": {
  "send": "將我的播放記錄傳送到 ListenBrainz",
  "text": {
   "mac": "連接裝有 RockWheel 的 iPod 時，它播放過的歌曲會傳送到你的 ListenBrainz 帳號。開啟期間，RockWheel 會在選單列中顯示一個圖像。",
   "windows": "連接裝有 RockWheel 的 iPod 時，它播放過的歌曲會傳送到你的 ListenBrainz 帳號。開啟期間，RockWheel 會在通知區域中顯示一個圖示。",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "正在檢查⋯",
  "cancel": "取消",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "登入失敗：{error}",
  "failed": "傳送失敗：{error}",
  "signedIn": "已登入為 {name}",
  "signedInAt": "已登入為 {name} ({by})",
  "signOut": "登出 ListenBrainz",
  "sendNow": "立即傳送",
  "sending": "正在傳送播放記錄到 ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel App {version} 已推出",
  "button": "更新",
  "downloading": "正在下載更新⋯ {pct}%",
  "installing": "正在安裝更新⋯",
  "failed": "更新未能安裝。RockWheel 維持原狀。",
  "busy": "請先完成正在進行的操作，然後按「更新」。",
  "moveFirst": "請先將 RockWheel 移到「應用程式」檔案夾：在目前的位置它無法自行更新。"
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "App 版本 {version}",
  "line": "{version} · {system}",
  "licence": "自由軟體：你可以依 GNU 通用公共授權條款第 3 版或更新版本分享和修改它。它的原始碼採用 GPL 第 2 版或更新版本；本 App 使用 Tauri 的視窗程式庫建置，該程式庫採用 Apache 授權條款 2.0，因此本 App 整體採用第 3 版或更新版本。",
  "network": "打開時，它會向 GitHub 詢問最新的 RockWheel 版本以及這個 App 的最新版本。它只會下載該版本的檔案，並在你選擇「更新」時下載 App 的新版本。RockWheel 本身不會傳送任何關於你、這台電腦或你的 iPod 的資訊。當你選擇「傳送記錄檔」時，它會把 iPod 的記錄檔儲存為 zip 放在「下載」中，並開啟一封電子郵件或 GitHub 上的 issue，其中有你的備註、iPod 的型號、iPod 上 RockWheel 和這個 App 的版本，以及這台電腦的作業系統。由你自己傳送。開啟「將我的播放記錄傳送到 Last.fm」後，iPod 播放過的歌曲會傳送到你的 Last.fm 帳號。",
  "close": "關閉"
 },
 "system": {
  "prompt_check": "RockWheel 想要讀取你的 iPod 的磁碟，以查看它啟動的是哪個韌體。",
  "prompt_install": "RockWheel 想要檢查你的 iPod 的磁碟，並準備讓它啟動 RockWheel。",
  "prompt_prepare": "RockWheel 想要準備你的 iPod 的磁碟，讓它啟動 RockWheel。",
  "prompt_convert": "RockWheel 想要清除 iPod 的磁碟，將其格式化為 Windows 格式，並準備好啟動 RockWheel。",
  "prompt_admin_read": "RockWheel 想要直接讀取你的 iPod 的磁碟。",
  "prompt_admin_prepare": "RockWheel 想要準備你的 iPod 的磁碟，讓它啟動 RockWheel。",
  "prompt_admin_convert": "RockWheel 想要清除 iPod 的磁碟並將其格式化為 Windows 格式。",
  "picker_title": "選擇 RockWheel 的版本檔案夾，或含有 rockbox.zip 的建置檔案夾",
  "aside_title": "要重新命名 .rockbox 檔案夾嗎？",
  "aside_text": "此 iPod 上的 .rockbox 檔案夾不是 RockWheel 的。它將重新命名為 .rockbox-old- 加上今天的日期，並保留在 iPod 上。其中的設定和資料庫不會轉移到 RockWheel。",
  "aside_rename": "重新命名並安裝",
  "aside_cancel": "取消",
  "plist_apple_events": "RockWheel 會從「音樂」讀取你的播放列表檔案夾，以便在你的 iPod 上顯示它們。",
  "plist_removable_volumes": "RockWheel 會讀取你的 iPod 上裝有哪個版本的韌體。",
  "menu_about": "關於 RockWheel",
  "menu_services": "服務",
  "menu_hide": "隱藏 RockWheel",
  "menu_hide_others": "隱藏其他",
  "menu_show_all": "顯示全部",
  "menu_quit": "結束 RockWheel",
  "menu_file": "檔案",
  "menu_close_window": "關閉視窗",
  "menu_edit": "編輯",
  "menu_undo": "還原",
  "menu_redo": "重做",
  "menu_cut": "剪下",
  "menu_copy": "拷貝",
  "menu_paste": "貼上",
  "menu_select_all": "全選",
  "menu_view": "顯示方式",
  "menu_fullscreen": "進入全螢幕",
  "menu_window": "視窗",
  "menu_minimize": "縮到最小",
  "menu_zoom": "縮放",
  "menu_help": "輔助說明",
  "menu_send_logs": "傳送 iPod 記錄檔⋯",
  "prompt_remove": "RockWheel 想從你的 iPod 磁碟中移除它的開機載入程式。"
 },
 "eject": {
  "button": "退出 iPod",
  "label": "退出 iPod",
  "ejecting": {
   "mac": "正在退出…",
   "windows": "正在安全移除…"
  },
  "head": {
   "mac": "iPod 已退出",
   "windows": "iPod 已安全移除"
  },
  "text": "現在可以拔除它了。RockWheel 會在啟動時、進度列執行期間更新資料庫。",
  "textPlain": "現在可以拔除它了。",
  "busy": {
   "mac": "{pid, select, none {{by} 正在使用 iPod，因此未能退出。請結束它，或稍候片刻，然後再試一次。} other {{by} (PID {pid}) 正在使用 iPod，因此未能退出。請結束它，或稍候片刻，然後再試一次。}}",
   "windows": "{pid, select, none {{by} 正在使用 iPod，因此未能安全移除。請結束它，或稍候片刻，然後再試一次。} other {{by} (PID {pid}) 正在使用 iPod，因此未能安全移除。請結束它，或稍候片刻，然後再試一次。}}"
  },
  "busyUnknown": {
   "mac": "有程式正在使用 iPod，因此未能退出。請關閉 iPod 上開啟的所有視窗，稍候片刻，然後再試一次。",
   "windows": "有程式正在使用 iPod，因此未能安全移除。請關閉 iPod 上開啟的所有視窗，稍候片刻，然後再試一次。"
  },
  "failed": {
   "mac": "無法退出 iPod：{error}",
   "windows": "無法安全移除 iPod：{error}"
  }
 },
 "digitGroup": "1,234 12,345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel 需要 Windows 格式（FAT32）。改成這種格式會清除 iPod 上的所有內容；RockWheel 安裝好後，與 iTunes 同步即可取回音樂。",
  "linux": "RockWheel 需要 Windows 格式（FAT32）。改成這種格式會清除 iPod 上的所有內容；RockWheel 安裝好後，與 Mac 上的 Finder 或 PC 上的 iTunes 同步即可取回音樂。"
 },
 "misplacedHead": "這台 iPod 的音樂卷宗不在 iPod classic 需要的位置",
 "misplacedText": "RockWheel 只能從 Apple 放置卷宗的位置啟動。在那裡重新格式化會清除 iPod 上的所有內容。",
 "diskModeHead": "請先讓 iPod 以 Apple 的磁碟模式啟動",
 "diskModeText": "關閉 iPod（按住 Play）。開啟它，並立即按住中央按鈕和 Play，直到出現磁碟模式畫面。然後連接它。",
 "unfinishedHead": "iPod 改為 Windows 格式的過程沒有完成",
 "unfinishedText": "RockWheel 可以再做一次；這會清除 iPod。不要在 Windows 中格式化它。",
 "versionAsk": {
  "head": "RockWheel 無法讀取這台 iPod 上是哪個版本的 Apple 軟體",
  "text": "在 iPod 上打開「設定 › 關於本機」。「版本」一行必須顯示 {needs}。",
  "yes": "顯示 {needs}"
 },
 "bootloaderReplace": "RockWheel 的開機載入程式會取代 Rockbox 的：它會安靜地啟動，Hold 會啟動 Apple 的軟體。",
 "bootloaderReplaceLater": "如果 iPod 上有 Rockbox 的開機載入程式，它會一直保留，直到你在檔案拷貝完成後選擇「重新安裝開機載入程式…」。RockWheel 的開機載入程式會安靜地啟動，Hold 會啟動 Apple 的軟體。",
 "reinstall": {
  "button": "重新安裝開機載入程式…"
 },
 "remove": {
  "button": "移除 RockWheel…",
  "head": "要從這台 iPod 移除 RockWheel 嗎？",
  "text": {
   "mac": "iPod 將再次啟動 Apple 的軟體。你的音樂會保留。RockWheel 的檔案夾也會保留：如有需要，可在 Finder 中刪除。",
   "windows": "iPod 將再次啟動 Apple 的軟體。你的音樂會保留。RockWheel 的檔案夾也會保留：如有需要，可在檔案總管中刪除。",
   "linux": "iPod 將再次啟動 Apple 的軟體。你的音樂會保留。RockWheel 的檔案夾也會保留：如有需要，可在檔案管理員中刪除。"
  },
  "go": "移除",
  "done": "RockWheel 已移除",
  "doneText": "從現在起，iPod 會啟動 Apple 的軟體。你的音樂仍在上面。"
 },
 "dfu": {
  "head": "讓 iPod 進入更新模式",
  "why": "RockWheel 的開機載入程式會寫入 iPod 自身的記憶體，與 Apple 的軟體並存。",
  "whyRemove": "RockWheel 的開機載入程式會從 iPod 自身的記憶體中移除，Apple 的軟體會像以前一樣啟動。",
  "steps": [
   "保持 iPod 連接。",
   "把 Hold 開關打開，再關閉。",
   "按住 Menu 和中央按鈕。大約 6 秒後 iPod 會重新啟動。",
   "繼續按住大約 8 秒，直到螢幕保持黑色。然後放開。"
  ],
  "waiting": "正在等待處於更新模式的 iPod…",
  "release": "放開按鈕。",
  "sending": "正在傳送 RockWheel 的開機載入程式",
  "sendingRemove": "正在移除 RockWheel 的開機載入程式",
  "listen": "你會聽到一聲短促的高音，接著是一低一高兩聲，iPod 隨即重新啟動。",
  "restarting": "iPod 正在重新啟動",
  "done": "RockWheel 的開機載入程式已安裝",
  "linuxAsk": "系統會詢問一次你的密碼，讓 RockWheel 在這台電腦重新啟動之前可以使用 iPod 的更新模式。",
  "refused": "iPod 沒有接受開機載入程式，它會像以前一樣啟動。你聽到的是一聲低音，還是兩聲？",
  "oneTone": "一聲",
  "twoTones": "兩聲",
  "refusedOne": "未更改任何內容。按住 Menu 和中央按鈕直到 iPod 重新啟動，然後再試一次。",
  "refusedTwo": "iPod 的記憶體中沒有它的空間。請傳送記錄；未更改任何內容。",
  "outcomes": {
   "taken_over": {
    "mac": "你的 Mac 先接管了 iPod。iPod 進入更新模式片刻之後，macOS 會把 Apple 的回復程式載入其中，這時 RockWheel 就無法使用它。未更改任何內容。按住 Menu 和中央按鈕直到 iPod 重新啟動，然後再試一次。",
    "windows": "你的 PC 先接管了 iPod。iPod 進入更新模式片刻之後，Windows 會把 Apple 的回復程式載入其中，這時 RockWheel 就無法使用它。未更改任何內容。按住 Menu 和中央按鈕直到 iPod 重新啟動，然後再試一次。"
   },
   "not_sent": "開機載入程式沒有到達 iPod。未更改任何內容。按住 Menu 和中央按鈕直到 iPod 重新啟動，然後再試一次。",
   "damaged": "iPod 的啟動記憶體可能已損壞。請在 Finder 或 iTunes 中回復它：這會清除它。同步後音樂會回來。",
   "no_return": "iPod 沒有回來。如果它的螢幕顯示 RockWheel，表示開機載入程式已安裝：在 iPod 上選擇「同步」，或把「設定 › 連接 › USB」設為「同步」。",
   "no_device": "iPod 沒有以更新模式出現。請再試一次這些步驟。",
   "driver_missing": "Windows 沒有 iPod 更新模式的驅動程式。請從 Apple 網站安裝 iTunes，然後再試一次。",
   "permission": "RockWheel 未獲准使用 iPod 的更新模式。",
   "several_devices": "有不只一台裝置處於更新模式。只讓這台 iPod 保持連接，然後再試一次。",
   "other_ipod": "當時連接著另一台 iPod，所以什麼都沒有傳送。只讓這台 iPod 保持連接，然後再試一次。",
   "wrong_image": "這些檔案中的開機載入程式不是這個 RockWheel 傳送的那種。未更改任何內容。"
  }
 }
});
