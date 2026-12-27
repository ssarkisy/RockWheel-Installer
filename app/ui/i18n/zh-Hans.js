// RockWheel's window in zh-Hans: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("zh-Hans", {
 "checkButton": "检查 iPod",
 "checking": "正在检查…",
 "fromFolder": "从文件夹安装…",
 "footChecks": "打开时检查新版本",
 "about": "关于",
 "sendLogs": "发送日志…",
 "showIn": {
  "mac": "在“访达”中显示",
  "windows": "在文件资源管理器中显示",
  "linux": "在文件夹中显示"
 },
 "download": "下载 {mb} MB",
 "searching": "正在查找你的 iPod…",
 "connectHead": "连接你的 iPod",
 "connectText": {
  "mac": "用数据线连接它。使用原厂固件时，它应出现在“访达”中；如果没有，请先在“访达”中为它启用磁盘使用。",
  "windows": "用数据线连接它。使用原厂固件时，它应出现在文件资源管理器中；如果没有，请先在 iTunes 中为它打开“启用磁盘使用”。",
  "linux": "用数据线连接它。使用原装固件时，它应出现在文件管理器中；如果没有，请先在 Mac 的“访达”或 PC 的 iTunes 中为它启用磁盘使用。"
 },
 "moreHead": "连接了不止一台 iPod",
 "moreText": "{n, plural, other {连接了 # 台 iPod。请只保留要安装的那一台。}}",
 "macHead": {
  "mac": "这台 iPod 已格式化为 Mac 格式",
  "windows": "这台 iPod 未格式化为 Windows 格式"
 },
 "macText": {
  "mac": "RockWheel 需要 Windows 格式（FAT32）。更换格式会抹掉 iPod 上的所有内容；RockWheel 安装好后，与“访达”同步即可找回音乐。",
  "windows": "RockWheel 需要 Windows 格式（FAT32）。请在这台电脑的 iTunes 中恢复 iPod：这会将其格式化为 FAT32，并抹掉它。请先同步它，然后安装 RockWheel。",
  "linux": "RockWheel 需要 Windows 格式（FAT32），而 Linux 版的这个应用暂时无法更改格式。请在 Windows 电脑的 iTunes 中恢复 iPod（这会将它格式化为 FAT32 并抹掉它），或在 Mac 上用 RockWheel 更改格式。然后安装 RockWheel。"
 },
 "eraseHint": "在下一屏输入 ERASE 之前，不会抹掉任何内容。",
 "erase": {
  "head": "要为 RockWheel 抹掉这台 iPod 吗？",
  "text": "{name, select, none {将 iPod 改为 Windows 格式（FAT32）会抹掉上面的所有内容：音乐、照片、播客以及你存放在上面的任何文件。} other {将“{name}”改为 Windows 格式（FAT32）会抹掉上面的所有内容：音乐、照片、播客以及你存放在上面的任何文件。}}",
  "steps": {
   "mac": [
    "请先与“访达”同步：只有这样，上次同步以来的播放次数和评分才会传到 Mac。",
    "RockWheel 安装好后，请再同步一次：音乐会从 Mac 回来。只存在 iPod 上的照片和文件不会回来。"
   ],
   "windows": [
    "请先与 iTunes 同步：上次同步以来的播放次数和评分只有这样才能传到你的 PC。",
    "RockWheel 安装好后，请再同步一次：音乐会从你的 PC 回来。只存在 iPod 上的照片和文件不会回来。"
   ],
   "linux": [
    "请先在与它同步的电脑上用“访达”或 iTunes 同步：上次同步以来的播放次数和评分只有这样才能传到那台电脑。",
    "RockWheel 安装好后，请在那里再同步一次：音乐会回来。只存在 iPod 上的照片和文件不会回来。"
   ]
  },
  "stays": "{model, select, photo {Apple 的软件会保留在 iPod photo 上，与 RockWheel 并存。} classic {Apple 的软件会保留在 iPod classic 上，与 RockWheel 并存。} other {Apple 的软件会保留在 iPod Video 上，与 RockWheel 并存。}}",
  "label": "输入 ERASE 以确认",
  "note": {
   "mac": "在抹掉任何内容之前，macOS 会询问你的密码。在 RockWheel 提示完成之前，请保持 iPod 连接。",
   "windows": "在抹掉任何内容之前，Windows 会请求许可。在 RockWheel 提示完成之前，请保持 iPod 连接。",
   "linux": "在抹掉任何内容之前，系统会询问你的密码。在 RockWheel 提示完成之前，请保持 iPod 连接。"
  },
  "cancel": "取消",
  "button": "抹掉并安装"
 },
 "noVolumeHead": "找不到 iPod 的音乐宗卷",
 "noVolumeText": {
  "mac": "Mac 能看到 iPod，但没有装载它的音乐宗卷。请稍等片刻，或拔下后重新连接。如果仍然没有出现（例如抹掉未完成之后），请在“访达”中恢复 iPod：选择它并点按“恢复 iPod”。",
  "windows": "Windows 能看到 iPod，但没有给它分配驱动器号。它可能是 Mac 格式：“检查 iPod”会告诉你。",
  "linux": "Linux 看到了 iPod，但没有装载它的音乐卷宗。请在文件管理器中打开 iPod，或拔下后重新连接。"
 },
 "cantReadText": {
  "mac": "RockWheel 未获准读取 iPod。请在“系统设置” › “隐私与安全性” › “文件和文件夹” › “可移除的宗卷”中允许。",
  "windows": "RockWheel 无法读取 iPod 的驱动器。",
  "linux": "RockWheel 无法读取 iPod 的驱动器。"
 },
 "classicRemountText": {
  "mac": "iPod 的音乐卷宗装载的方式让 RockWheel 无法使用它。开始后 RockWheel 会重新装载它。",
  "windows": "iPod 的音乐卷宗装载的方式让 RockWheel 无法使用它。开始后 RockWheel 会重新装载它。",
  "linux": "iPod 的音乐卷宗装载的方式让 RockWheel 无法使用它。开始后 RockWheel 会重新装载它，Linux 可能会要求输入密码。"
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · 可用 {free}}}",
 "gb": "{n} GB",
 "noDevice": "没有 iPod",
 "onYourIpod": "你的 iPod 上",
 "latest": "最新",
 "available": "可用",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "仅原厂固件",
 "kindDev": "开发版本",
 "kindUnfinished": "更新未完成",
 "kindOther": "其他播放器的固件（{target}）",
 "noRockWheel": "无",
 "versionUnknown": "未知",
 "latestUnknown": "—",
 "latestOffline": "无法检查",
 "latestChecking": "正在检查…",
 "noRelease": {
  "offline": "这台电脑未连接互联网，因此无法下载 RockWheel。请检查互联网连接，然后重试。",
  "unreachable": "无法连接 GitHub，因此无法下载 RockWheel。请检查互联网连接，然后重试。",
  "answered": "GitHub 返回了错误（HTTP {status}），因此无法下载 RockWheel。请稍后重试。"
 },
 "offers": {
  "install": "可以安装 RockWheel {to}。你的音乐会保留在 iPod 上，原厂固件也会保留。",
  "rockbox": "Rockbox。它的设置会保存在名为 .rockbox-old 的文件夹中。",
  "update": "有可用更新 {from} → {to}。你的设置、资料库和播放次数保持不变。",
  "up_to_date": "iPod 上已是最新版本 {version}。",
  "newer": "{version} 比最新发布的版本 {latest} 更新。",
  "development_build": "开发版本：不会单独为它提供版本。",
  "unknown_version": "RockWheel，但无法读取其版本。",
  "no_release": "",
  "not_supported": "不支持这台 iPod：RockWheel 可在 iPod Video（第 5 代和第 5.5 代）和 iPod photo 上运行。",
  "no_build": "最新版本 {version} 没有适用于这台 iPod 的 RockWheel。",
  "finish": "更新到 {to} 未完成。完成之前，iPod 会启动之前的版本。"
 },
 "go": {
  "install": "安装 RockWheel {to}",
  "update": "更新到 {to}",
  "reinstall": "重新安装 {version}",
  "finish": "完成更新到 {to}",
  "erase": "抹掉并安装 RockWheel…",
  "remount": "重新装载并继续"
 },
 "passwordNote": {
  "mac": "macOS 会要求输入你的密码以读取 iPod 的磁盘。“检查 iPod”不会写入任何内容。",
  "windows": "Windows 会请求你的许可以读取 iPod 的磁盘。“检查 iPod”不会写入任何内容。",
  "linux": "系统会询问你的密码，以打开 iPod 的磁盘。“检查 iPod”不会写入任何内容。"
 },
 "goNote": {
  "mac": "macOS 会要求输入一次你的密码，以检查 iPod 的磁盘。",
  "windows": "Windows 会请求一次你的许可，以检查 iPod 的磁盘。",
  "linux": "系统会询问你的密码，以打开 iPod 的磁盘。"
 },
 "cancelledNote": {
  "mac": "已取消。没有更改任何内容。",
  "windows": "已取消。没有更改任何内容。",
  "linux": "已取消。没有更改任何内容。如果你还没有为这个账户设置密码（比如新的 Steam Deck），请打开 Konsole 并输入 passwd。"
 },
 "resultHead": "检查结果",
 "resultRaw": "完整报告",
 "cancelled": {
  "mac": "检查已取消。没有读取任何内容。",
  "windows": "检查已取消。没有读取任何内容。",
  "linux": "检查已取消。没有读取任何内容。如果你还没有为这个账户设置密码（比如新的 Steam Deck），请打开 Konsole 并输入 passwd。"
 },
 "failed": "检查失败：{error}",
 "rows": {
  "model": "型号",
  "format": "格式",
  "bootloader": "引导程序",
  "partition": "固件分区",
  "sector": "扇区大小",
  "osos": "主固件映像",
  "next": "下一个映像",
  "gap": "引导程序后的空间",
  "maxBoot": "原位可容纳的最大引导程序",
  "method": "读取方式",
  "patcherError": "ipodpatcher",
  "directError": "直接读取",
  "refused": "已拒绝"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "另一款 iPod（型号 {number}）",
 "formatWin": "Windows（FAT32），“winpod”",
 "formatMac": "Mac（HFS+），“macpod”",
 "bootloaderYes": "{name, select, none {已安装，{n, plural, other {# 字节}}} other {已安装，{n, plural, other {# 字节}}（{name}）}}",
 "bootloaderNo": "未安装",
 "bootloaderUnknown": "未知：无法读取磁盘",
 "bytes": "{n, plural, other {# 字节}}",
 "osos": "位于 {offset}，长度 {length}，引导程序位于 +{entry}",
 "methods": {
  "authopen": "macOS 的 authopen",
  "direct": "直接读取",
  "helper": "辅助程序",
  "classic": "iPod 自身的文件"
 },
 "run": {
  "headUpdate": "正在更新到 {version}",
  "headFinish": "正在完成更新到 {version}",
  "headFolder": "正在从文件夹安装",
  "sub": "请保持 iPod 连接。",
  "files": {
   "now": "正在下载 {version}",
   "nowFolder": "正在检查文件",
   "done": "已下载并检查",
   "doneFolder": "文件已检查"
  },
  "ipod": {
   "now": "正在检查 iPod",
   "nowNote": {
    "mac": "macOS 正在要求输入你的密码",
    "windows": "Windows 正在请求许可",
    "linux": "系统正在询问你的密码"
   },
   "done": "iPod 已检查",
   "doneNote": "{model, select, photo {iPod photo，已准备好更新} classic {iPod classic，已准备好更新} other {iPod Video，已准备好更新}}",
   "doneNoteFirst": "{model, select, photo {iPod photo，已准备好安装 RockWheel} classic {iPod classic，已准备好安装 RockWheel} other {iPod Video，已准备好安装 RockWheel}}"
  },
  "erase": {
   "now": "正在抹掉 iPod 并格式化为 Windows 格式",
   "nowNote": "请勿拔下 iPod",
   "done": "已抹掉并格式化为 Windows 格式",
   "checked": "{model, select, photo {iPod photo，Mac 格式} classic {iPod classic，已准备好格式化} other {iPod Video，Mac 格式}}"
  },
  "prepare": {
   "now": "正在准备 iPod 以启动 RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows 再次请求许可"
   },
   "done": "iPod 已准备好启动 RockWheel",
   "doneNote": "iPod 自带的固件也会保留"
  },
  "copy": "正在拷贝 RockWheel {version}",
  "check": "正在检查拷贝",
  "eject": {
   "mac": "正在推出",
   "windows": "正在安全删除"
  },
  "filesOf": "{total, plural, other {{done} / # 个文件}}",
  "mbOf": "{done} / {total} MB",
  "stop": "停止",
  "stopping": "将在这个文件之后停止…"
 },
 "done": {
  "head": "RockWheel {version} 已在你的 iPod 上",
  "ejected": {
   "mac": "iPod 已推出。",
   "windows": "iPod 已安全删除。"
  },
  "next": "拔下 iPod。它会自动重新启动到 {version}。",
  "firstSteps": {
   "mac": [
    "拔下 iPod。如果它没有自动重新启动，请按住 Menu 和中央按钮，直到它重新启动。",
    "重新连接它。它会在“访达”中显示为 iPod：从那里同步你的音乐。不要在“访达”中选择“恢复”：那会抹掉 iPod 并移除 RockWheel。",
    "拔下它。进度条运行时会载入资料库。"
   ],
   "windows": [
    "拔下 iPod。如果它没有自动重新启动，请按住 Menu 和中央按钮，直到它重新启动。",
    "重新连接它。它会在 iTunes 中显示为 iPod：从那里同步你的音乐。不要在 iTunes 中选择“恢复”：那会抹掉 iPod 并移除 RockWheel。",
    "拔下它。进度条运行时会载入资料库。"
   ],
   "linux": [
    "拔下 iPod。如果它没有自动重新启动，请按住 Menu 和中央按钮，直到它重新启动。",
    "重新连接它。用 Mac 的“访达”或 PC 的 iTunes 同步音乐，或在文件管理器中把歌曲拷贝到它上面：iPod 会把它们加入资料库。不要恢复它：那会抹掉 iPod 并移除 RockWheel。",
    "拔下它。进度条运行时会载入资料库。"
   ]
  },
  "convertedStep": "重新连接它。它会在“访达”中显示为 iPod：在那里同步，你的音乐就会从 Mac 回来。不要在“访达”中选择“恢复”：那会抹掉 iPod 并移除 RockWheel。",
  "firstNote": "{model, select, photo {如果要改为启动原厂固件，请在启动时打开 Hold 开关。} classic {如果要改为启动 Apple 的软件，请在启动时打开 Hold 开关。} other {如果要改为启动原厂固件（例如为了视频），请在启动时打开 Hold 开关。}}",
  "rewritten": "{n, plural, other {有 # 个文件写入了两次：第一次的拷贝读回时不一致。}}",
  "gamesMissing": "这些文件不含额外游戏，因此游戏保持原样。",
  "button": "完成",
  "classicNote": {
   "mac": "不要在“访达”中选择“更新”或“恢复”：更新会移除 RockWheel 的引导程序，恢复会抹掉 iPod。",
   "windows": "不要在 iTunes 中选择“更新”或“恢复”：更新会移除 RockWheel 的引导程序，恢复会抹掉 iPod。",
   "linux": "不要在“访达”或 iTunes 中选择“更新”或“恢复”：更新会移除 RockWheel 的引导程序，恢复会抹掉 iPod。"
  },
  "bootloaderOffered": "这台 iPod 的引导程序可能还不是 RockWheel 自己的：“重新安装引导程序…”会通过 iPod 的更新模式把它装进去。",
  "bootloaderIfApple": "拔下 iPod。它的文件已更新。如果之后它启动的是 Apple 的软件，“重新安装引导程序…”会把 RockWheel 的引导程序装进去。",
  "rockboxBootloaderStays": "拔下 iPod。它的文件已更新，如果有 Rockbox 的引导程序，它会启动这些文件。“重新安装引导程序…”会把它换成 RockWheel 的引导程序；如果启动的是 Apple 的软件，也会把 RockWheel 的引导程序装进去。",
  "descriptionUnread": {
   "mac": "“访达”会把这台 iPod 显示为 120 GB 的机型：这次 RockWheel 没能读到 iPod 对自身的描述。要修正，请以 Apple 的磁盘模式重新连接它并运行 RockWheel。",
   "windows": "iTunes 会把这台 iPod 显示为 120 GB 的机型：这次 RockWheel 没能读到 iPod 对自身的描述。要修正，请以 Apple 的磁盘模式重新连接它，运行 RockWheel，并在 Windows 询问时允许。",
   "linux": "“访达”和 iTunes 会把这台 iPod 显示为 120 GB 的机型：这次 RockWheel 没能读到 iPod 对自身的描述。要修正，请以 Apple 的磁盘模式重新连接它，运行 RockWheel，并在系统询问时输入密码。"
  },
  "descriptionUnsaved": {
   "mac": "“访达”会把这台 iPod 显示为 120 GB 的机型：RockWheel 没能保存 iPod 对自身的描述。",
   "windows": "iTunes 会把这台 iPod 显示为 120 GB 的机型：RockWheel 没能保存 iPod 对自身的描述。",
   "linux": "“访达”和 iTunes 会把这台 iPod 显示为 120 GB 的机型：RockWheel 没能保存 iPod 对自身的描述。"
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod 还需要 {short_mb} MB 可用空间",
   "text": {
    "mac": "请释放一些空间（在“访达”中移除几张专辑），然后重试。iPod 上没有更改任何内容。",
    "windows": "请释放一些空间（在 iTunes 中移除几张专辑），然后重试。iPod 上没有更改任何内容。",
    "linux": "腾出一些空间（从 iPod 删除一些音乐）后再试。iPod 上没有更改任何内容。"
   }
  },
  "download": {
   "head": "无法下载 RockWheel",
   "text": "请检查互联网连接，然后按“继续”。"
  },
  "damaged": {
   "head": "下载的文件已损坏",
   "text": "校验和不匹配，因此没有拷贝任何内容。请稍后重试。"
  },
  "unknown_bootloader": {
   "head": "引导程序不是预期的那个",
   "text": "这个版本的引导程序不是本应用认识的。没有拷贝任何内容。"
  },
  "missing": {
   "head": "那个文件夹中没有适用于这台 iPod 的 RockWheel",
   "text": "请选择 RockWheel 的版本文件夹，或包含 rockbox.zip 的构建文件夹。"
  },
  "no_build": {
   "head": "此版本没有适用于这台 iPod 的 RockWheel",
   "text": "请从含有适用于这台 iPod 的 RockWheel 的文件夹安装，或等待包含它的版本。没有更改任何内容。"
  },
  "archive": {
   "head": "无法读取这些文件",
   "text": "固件压缩包已损坏，或不是适用于这台 iPod 的 RockWheel。没有拷贝任何内容。"
  },
  "files": {
   "head": "无法读取这些文件",
   "text": "请拷贝报告以提交问题。"
  },
  "no_ipod": {
   "head": "iPod 未连接",
   "text": "请连接它，然后按“继续”。"
  },
  "no_volume": {
   "head": "找不到 iPod 的音乐宗卷",
   "text": "请稍等片刻，或拔下 iPod 后重新连接，然后按“继续”。"
  },
  "more_than_one": {
   "head": "连接了不止一台 iPod",
   "text": "请只保留要安装的那一台。"
  },
  "mac_formatted": {
   "head": {
    "mac": "这台 iPod 已格式化为 Mac 格式",
    "windows": "这台 iPod 未格式化为 Windows 格式"
   },
   "text": {
    "mac": "RockWheel 需要 Windows 格式（FAT32）。请返回并选择“抹掉并安装 RockWheel…”来更改。没有更改任何内容。",
    "windows": "RockWheel 需要 Windows 格式（FAT32）。请在这台电脑的 iTunes 中恢复 iPod：这会将其格式化为 FAT32，并抹掉它。没有更改任何内容。",
    "linux": "RockWheel 需要 Windows 格式（FAT32），而 Linux 版的这个应用暂时无法更改格式。请在 Windows 电脑的 iTunes 中恢复 iPod，或在 Mac 上用 RockWheel 更改格式。没有更改任何内容。"
   }
  },
  "erase_failed": {
   "head": "无法抹掉 iPod",
   "text": "新格式没有写入：iPod 保持原样，仍为 Mac 格式，音乐也还在。请重新连接后再试一次。"
  },
  "erase_half": {
   "head": "iPod 只抹掉了一半",
   "text": "它的磁盘上现在没有任何一种完整的格式。请在“访达”中恢复：选择 iPod 并点按“恢复 iPod”，它会重新获得 Apple 的软件和 Mac 格式。然后再次运行 RockWheel。如果“访达”看不到 iPod，请先让它进入磁盘模式：按住 Menu 和 Select 直到它重启，然后按住 Select 和 Play。"
  },
  "format_failed": {
   "head": "无法格式化 iPod",
   "text": "它已被抹掉，但新的音乐宗卷无法写入。请在“访达”中恢复：选择 iPod 并点按“恢复 iPod”。然后再次运行 RockWheel。"
  },
  "erase_not_seen": {
   "head": "Mac 没有识别到 iPod 的新格式",
   "text": "iPod 已被抹掉并格式化为 Windows 格式，Apple 的软件仍能在上面启动。请拔下后重新连接，再运行 RockWheel：安装会从那里继续。RockWheel 安装好后，请将 iPod 与“访达”同步以找回音乐。"
  },
  "convert_refused": {
   "head": "RockWheel 无法更改这台 iPod 的格式",
   "text": "它的磁盘布局与 RockWheel 对 iPod Video、photo 或 classic 预期的不同，因此没有抹掉任何内容。请复制报告用于 issue。"
  },
  "not_supported": {
   "head": "不支持这台 iPod",
   "text": "RockWheel 可在 iPod Video（第 5 代和第 5.5 代）、iPod photo 和 iPod classic 上运行。没有更改任何内容。"
  },
  "not_supported_layout": {
   "head": "不支持这台 iPod",
   "text": {
    "mac": "RockWheel 可在 iPod Video（第 5 代和第 5.5 代）和 iPod photo 上运行，而这台 iPod 的磁盘布局与它们不同。如果它是其中之一，请在“访达”中恢复它（这会将它抹掉），然后安装 RockWheel。没有更改任何内容。",
    "windows": "RockWheel 可在 iPod Video（第 5 代和第 5.5 代）和 iPod photo 上运行，而这台 iPod 的磁盘布局与它们不同。如果它是其中之一，请在 iTunes 或 Apple Devices 中恢复它（这会将它抹掉），然后安装 RockWheel。没有更改任何内容。",
    "linux": "RockWheel 适用于 iPod Video（第 5 代和第 5.5 代）和 iPod photo，而这台 iPod 的磁盘布局与它们不同。如果它是其中之一，请在 Mac 的“访达”或 PC 的 iTunes 中恢复它（这会抹掉它），然后安装 RockWheel。没有更改任何内容。"
   }
  },
  "old_firmware": {
   "head": "这台 iPod 需要先装上 Apple 最新的软件",
   "text": {
    "mac": "它的 Apple 软件是 {has}，而 RockWheel 需要 {needs}。请在“访达”中选择 iPod 并点按“更新”，不要点“恢复”：更新会保留你的音乐。然后再次运行 RockWheel。没有更改任何内容。",
    "windows": "它的 Apple 软件是 {has}，而 RockWheel 需要 {needs}。请在 iTunes 中选择 iPod 并点按“更新”，不要点“恢复”：更新会保留你的音乐。然后再次运行 RockWheel。没有更改任何内容。",
    "linux": "它的 Apple 软件是 {has}，而 RockWheel 需要 {needs}。请在 Mac 的“访达”或 PC 的 iTunes 中选择 iPod 并点按“更新”，不要点“恢复”：更新会保留你的音乐。然后再次运行 RockWheel。没有更改任何内容。"
   },
   "classicWhy": "请在安装 RockWheel 之前更新它：之后再更新会移除 RockWheel 的引导程序。"
  },
  "unreadable": {
   "head": "无法读取 iPod",
   "text": "请重新连接它，然后按“继续”。"
  },
  "not_allowed": {
   "head": "密码未被接受",
   "text": {
    "mac": "读取和准备 iPod 的磁盘需要管理员密码。没有更改任何内容。",
    "windows": "读取和准备 iPod 的磁盘需要管理员密码。没有更改任何内容。",
    "linux": "读取和准备 iPod 的磁盘需要管理员密码。没有更改任何内容。如果你还没有为这个账户设置密码（比如新的 Steam Deck），请打开 Konsole 并输入 passwd。"
   }
  },
  "no_password": {
   "head": "系统无法询问你的密码",
   "text": "打开 iPod 的磁盘需要你的密码。在 Steam Deck 上请先设置一个：打开 Konsole 并输入 passwd。然后再试一次。没有更改任何内容。"
  },
  "no_udisks": {
   "head": "RockWheel 需要 udisks2",
   "text": "它通过 udisks2 找到并打开 iPod，但这台电脑上没有运行 udisks2。请安装你系统的 udisks2 软件包，或在终端中用脚本安装 RockWheel。"
  },
  "no_bootloader_file": {
   "head": "这些文件无法准备新的 iPod",
   "text": "首次安装需要版本中适用于这台 iPod 的引导程序。请选择版本文件夹，或安装最新版本。没有更改任何内容。"
  },
  "prepare_refused": {
   "head": "无法准备 iPod",
   "text": "它的固件布局与预期不符。请拷贝报告以提交问题。没有更改任何内容。"
  },
  "restore_ipod": {
   "head": "RockWheel 无法安装到这台 iPod 的固件上",
   "text": {
    "mac": "它的固件分区的布局方式无法被安装器安全地更改，因此没有更改任何内容。在“访达”中恢复 iPod 会重新布局：选择它并点按“恢复 iPod”。这会抹掉 iPod，并移除其他 App 对它上面的 Apple 软件所做的更改；之后请重新同步你的音乐。然后安装 RockWheel。",
    "windows": "它的固件分区的布局方式无法被安装器安全地更改，因此没有更改任何内容。在 iTunes 或 Apple Devices 中恢复 iPod 会重新布局。这会抹掉 iPod，并移除其他 App 对它上面的 Apple 软件所做的更改；之后请重新同步你的音乐。然后安装 RockWheel。",
    "linux": "它的固件分区布局方式让安装器无法安全更改，因此没有更改任何内容。在 Mac 的“访达”或 PC 的 iTunes 中恢复 iPod 会重新布局。这会抹掉 iPod，并移除其他应用对其上 Apple 软件所做的更改；之后请把音乐放回去。然后安装 RockWheel。"
   }
  },
  "cut_short": {
   "head": "上次安装被中断",
   "text": {
    "mac": "这台电脑上保留的那次安装所更改内容的拷贝已损坏或丢失，因此 RockWheel 无法完成或撤销它。iPod 的固件可能只更改了一半：请在“访达”中恢复 iPod（选择它并点按“恢复 iPod”；这会将它抹掉），然后安装 RockWheel。",
    "windows": "这台电脑上保留的那次安装所更改内容的拷贝已损坏或丢失，因此 RockWheel 无法完成或撤销它。iPod 的固件可能只更改了一半：请在 iTunes 或 Apple Devices 中恢复 iPod（这会将它抹掉），然后安装 RockWheel。",
    "linux": "这台电脑上关于那次安装所做更改的副本已损坏或丢失，因此 RockWheel 无法完成或撤销它。iPod 的固件可能只改了一半：请在 Mac 的“访达”或 PC 的 iTunes 中恢复 iPod（这会抹掉它），然后安装 RockWheel。"
   }
  },
  "backup": {
   "head": "RockWheel 无法保留备份",
   "text": "它会先在这台电脑上保留一份所更改内容的拷贝，但没能做到。没有更改任何内容。"
  },
  "backup_room": {
   "head": "这台电脑上没有空间存放备份",
   "text": "在更改 iPod 之前，RockWheel 会先在这台电脑上保留一份所更改内容的拷贝，这需要 {short_mb} MB 可用空间。请腾出一些空间，然后按“继续”。没有更改任何内容。"
  },
  "unmount": {
   "head": "iPod 正在使用中",
   "text": "{by, select, none {请关闭 iPod 上打开的所有窗口，然后按“继续”。没有更改任何内容。} other {{by} 正在使用 iPod。请退出它，然后按“继续”。没有更改任何内容。}}"
  },
  "rolled_back": {
   "head": "无法准备 iPod",
   "text": "写入的内容读回时不一致，因此 RockWheel 已将 iPod 恢复原样。请重新连接它，然后按“继续”重试。"
  },
  "restore_failed": {
   "head": "iPod 只准备了一半",
   "text": "RockWheel 已在这台电脑上保留了它更改的内容。请重新连接 iPod 并按“继续”：它会先完成或撤销这次更改。如果在此期间 iPod 无法启动，它的磁盘模式仍然可用：在它重新启动时按住中央按钮和 Play。"
  },
  "backup_copy": {
   "head": "RockWheel 无法保留它的备份",
   "text": "iPod 的备份无法拷贝到应用自己的文件夹中，因此留在了报告所说的位置。请拷贝报告以提交问题。"
  },
  "fda_refused": {
   "head": "macOS 仍然拒绝访问 iPod 的磁盘",
   "text": "“完全磁盘访问权限”已打开，但 macOS 仍不允许 RockWheel 访问 iPod 的磁盘。请拷贝报告以提交问题。没有更改任何内容。"
  },
  "prepare_failed": {
   "head": "无法准备 iPod",
   "text": "iPod 上没有更改任何内容。“详细信息”中说明了原因；按“继续”重试，如果再次发生，请拷贝报告。"
  },
  "check_unknown": {
   "head": "无法读取 iPod 的磁盘",
   "text": "请重新连接 iPod，然后按“继续”。没有更改任何内容。"
  },
  "check_failed": {
   "head": "无法检查 iPod",
   "text": "请重新连接 iPod，然后按“继续”。没有更改任何内容。"
  },
  "ipod_changed": {
   "head": "iPod 已更换",
   "text": "请只连接你开始时使用的那台 iPod，然后再试一次。"
  },
  "write": {
   "head": "拷贝已停止",
   "text": "请重新连接 iPod 并按“继续”：更新会从这里继续。在此之前，iPod 会启动之前的版本。"
  },
  "full": {
   "head": "iPod 已满",
   "text": "请释放一些空间，然后按“继续”。在此之前，iPod 会启动之前的版本。"
  },
  "read": {
   "head": "无法读回拷贝",
   "text": "请重新连接 iPod，然后按“继续”再次检查。"
  },
  "remount": {
   "head": "无法检查拷贝",
   "text": "{by, select, none {请关闭 iPod 上打开的所有“访达”窗口，然后按“继续”。} other {{by} 正在使用 iPod。请退出它，然后按“继续”。}}",
   "lost": "RockWheel 为检查而卸载 iPod 的音乐宗卷后，该宗卷没有再次装载。请重新连接 iPod，然后按“继续”再次检查拷贝。",
   "otherDisk": "iPod 的宗卷出现在一个 RockWheel 无法确认是这台 iPod 的磁盘上，因此没有从中读取任何内容。请只连接你开始时使用的那台 iPod，然后按“继续”。",
   "busy": "iPod 的宗卷仍在使用中，因此无法为检查而卸载，macOS 也没有说明是什么在使用它。请退出可能正在使用 iPod 的应用，然后按“继续”。"
  },
  "mismatch": {
   "head": "拷贝两次都不一致",
   "text": "一个文件重新写入后读回时仍不一致。iPod 的磁盘可能有问题：请拷贝报告以提交问题，然后按“继续”再试一次。"
  },
  "generic": {
   "head": "出了点问题",
   "text": "请拷贝报告以提交问题。"
  },
  "afterErase": "iPod 已被抹掉，现在是 Windows 格式；Apple 的软件仍能在上面启动。点按“继续”以安装 RockWheel。安装好后，请将 iPod 与“访达”同步以找回音乐。",
  "erasedNote": "iPod 已被抹掉，现在是 Windows 格式：RockWheel 安装好后，请与“访达”同步以找回音乐。",
  "nothingChanged": "没有更改任何内容。",
  "cancelledHead": "密码对话框已取消",
  "classic_erase_failed": {
   "head": "无法抹掉 iPod",
   "text": "新的格式没有生效：iPod 和原来一样，音乐也在。请重新连接它，然后再试一次。"
  },
  "classic_unfinished": {
   "head": "iPod 改为 Windows 格式的过程没有完成",
   "text": "iPod 已被抹掉。请以 Apple 的磁盘模式重新连接它并运行 RockWheel：它会再格式化 iPod 一次。不要在 Windows 中格式化它。"
  },
  "classic_damaged": {
   "head": "无法把 iPod 的磁盘恢复原样",
   "text": "iPod 已被抹掉。请在“访达”或 iTunes 中恢复它：这会重新格式化它，同步后音乐会回来。请复制报告用于 issue。"
  },
  "classic_not_seen": {
   "head": "电脑没有看到 iPod 的新格式",
   "text": "iPod 已被抹掉并格式化为 Windows 格式。请拔下它，以 Apple 的磁盘模式重新连接并运行 RockWheel：它会从那里继续安装。"
  },
  "remove_failed": {
   "head": "无法移除 RockWheel",
   "text": "没有更改任何内容。“详细信息”中说明了原因。"
  },
  "remove_damaged": {
   "head": "iPod 的固件分区可能已损坏",
   "text": "写入的内容读回时不一致，旧的内容也无法放回。请在“访达”或 iTunes 中恢复 iPod：这会抹掉它，同步后音乐会回来。请复制报告用于 issue。"
  },
  "remove_nothing": {
   "head": "这台 iPod 上没有 RockWheel 的引导程序",
   "text": "它已经在启动 Apple 的软件。没有更改任何内容。"
  }
 },
 "stopped": {
  "head": "已停止",
  "text": "更新尚未完成。完成之前，iPod 会启动之前的版本。下次应用会提议完成它。",
  "textEarly": "iPod 上没有更改任何内容。"
 },
 "copyReport": "拷贝报告",
 "copied": "已拷贝",
 "continueButton": "继续",
 "finishButton": "完成更新",
 "back": "返回",
 "details": "详细信息",
 "fda": {
  "head": "允许 RockWheel 访问 iPod 的磁盘",
  "text": "即使输入了你的密码，macOS 也不允许 RockWheel 读取或准备 iPod 的磁盘。它需要一次“完全磁盘访问权限”：",
  "steps": [
   "打开“系统设置” › “隐私与安全性” › “完全磁盘访问权限”。",
   "打开 RockWheel。如果它不在列表中，请用 + 添加：它在“应用程序”中。",
   "如果 macOS 要求退出 RockWheel，请允许，然后再次打开它。",
   "按“重试”。"
  ],
  "open": "打开系统设置",
  "again": "重试",
  "note": "RockWheel 只将它用于 iPod 的磁盘。之后你可以再次关闭此权限。"
 },
 "options": {
  "head": "选项",
  "games": {
   "title": "额外游戏",
   "text": "来自 Rockbox 的八款游戏，位于“附加功能” › “游戏”，每次更新都会保持最新。",
   "always": "{games}始终都在。",
   "pendingOn": "安装或更新时会添加额外游戏。",
   "pendingOff": "安装或更新时会移除额外游戏。",
   "pendingAdd": "{n, plural, other {安装或更新时会添加{games}。}}",
   "pendingDrop": "{n, plural, other {安装或更新时会移除{games}。}}",
   "noIpod": "请连接 iPod 以进行选择。",
   "noGames": "最新版本没有适用于这台 iPod 的额外游戏。",
   "names": {
    "2048": "2048",
    "bubbles": "泡泡",
    "clix": "Clix",
    "reversi": "黑白棋",
    "rockblox": "Rockblox",
    "sokoban": "推箱子",
    "spacerocks": "Space Rocks",
    "sudoku": "数独",
    "brickmania": "打砖块",
    "solitaire": "纸牌",
    "jewels": "宝石",
    "minesweeper": "扫雷",
    "blackjack": "二十一点"
   }
  },
  "folders": {
   "title": "播放列表文件夹",
   "text": {
    "mac": "“访达”不会将播放列表文件夹同步到这台 iPod。请从“音乐”中带过来，它们会在下次同步后出现。",
    "windows": "iTunes 不会将播放列表文件夹同步到这台 iPod。请从 iTunes 中带过来，它们会在下次同步后出现。"
   },
   "more": {
    "mac": "更改文件夹后，请再带过来一次。只有文件夹的名称及其中包含哪些播放列表会传到 iPod。",
    "windows": "更改文件夹后，请再带过来一次。只有文件夹的名称及其中包含哪些播放列表会传到 iPod。"
   },
   "hint": {
    "mac": "macOS 会询问一次是否允许 RockWheel 读取你在“音乐”中的播放列表。",
    "windows": "需要从 Apple 网站下载的 iTunes：Microsoft Store 中的版本无法读取。"
   },
   "go": {
    "mac": "从“音乐”带过来",
    "windows": "从 iTunes 带过来"
   },
   "reading": {
    "mac": "正在读取你在“音乐”中的播放列表…",
    "windows": "正在读取你在 iTunes 中的播放列表…"
   },
   "done": "{folders, plural, other {已将 # 个文件夹（共含 {playlists, plural, other {# 个播放列表}}）传到 iPod。它们会在下次同步后出现。}}",
   "none": {
    "mac": "“音乐”中没有播放列表文件夹，因此没有写入任何内容：iPod 保留它已有的文件夹。如果“音乐”刚刚打开，请等资料库载入后重试。",
    "windows": "iTunes 中没有播放列表文件夹，因此没有写入任何内容：iPod 保留它已有的文件夹。如果 iTunes 刚刚打开，请等资料库载入后重试。"
   },
   "needsRockWheel": "请先安装 RockWheel，因为这些文件夹会放入 iPod 上它自己的文件夹中。",
   "openAutomation": "打开系统设置",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel 未获准读取“音乐”。请在“系统设置” › “隐私与安全性” › “自动化”中，打开 RockWheel 下的“音乐”，然后重试。没有写入任何内容。",
     "windows": "iTunes 拒绝了请求。没有写入任何内容。"
    },
    "no_answer": {
     "mac": "“音乐”没有响应。请打开“音乐”，关闭它显示的任何窗口，然后重试。没有写入任何内容。",
     "windows": "iTunes 没有响应。请打开 iTunes，关闭它显示的任何窗口，然后重试。没有写入任何内容。"
    },
    "no_itunes": "无法连接 iTunes。请从 Apple 网站安装 iTunes（Microsoft Store 中的版本无法读取），打开它一次，然后重试。没有写入任何内容。",
    "unreadable": {
     "mac": "无法读取“音乐”的回复。没有写入任何内容。",
     "windows": "无法读取 iTunes 的回复。没有写入任何内容。"
    },
    "failed": {
     "mac": "读取“音乐”中的播放列表失败。没有写入任何内容。",
     "windows": "读取 iTunes 中的播放列表失败。没有写入任何内容。"
    },
    "no_rockwheel": "请先安装 RockWheel：这些文件夹会放入 iPod 上它自己的文件夹中。没有写入任何内容。",
    "no_ipod": "请连接 iPod，然后重试。没有写入任何内容。",
    "more_than_one": "连接了不止一台 iPod。请只保留一台，然后重试。没有写入任何内容。",
    "mac_formatted": "这台 iPod 需要先使用 Windows 格式（FAT32）。没有写入任何内容。",
    "no_volume": "找不到 iPod 的音乐宗卷。请稍等片刻，然后重试。没有写入任何内容。",
    "ipod_changed": "读取播放列表时 iPod 发生了变化。请重新连接它，然后重试。没有写入任何内容。",
    "write": "无法将文件夹写入 iPod。请重新连接它，然后再带过来一次。",
    "generic": "出了点问题。没有写入任何内容。"
   }
  },
  "covers": {
   "title": "封面",
   "line": {
    "awaitingSync": "封面尚未同步。请同步 iPod。",
    "waiting": "{n, plural, other {# 个封面尚未同步。请再次同步。}}",
    "cantShow": "{n, plural, =1 {1 个封面无法在 iPod 上显示。点击下方的按钮，制作一个它能显示的副本。} other {# 个封面无法在 iPod 上显示。点击下方的按钮，制作它能显示的副本。}}",
    "noArtwork": {
     "mac": "{n, plural, other {# 首歌曲在“音乐”中没有封面。请在“音乐”中添加封面，然后同步。}}",
     "windows": "{n, plural, other {# 首歌曲在 iTunes 中没有封面。请在 iTunes 中添加封面，然后同步。}}",
     "linux": "{n, plural, other {# 首歌曲在你用来同步的应用中没有封面。请在该应用中添加封面，然后同步。}}"
    },
    "blurry": "部分封面在主菜单中显得模糊。请在 iPod 上选择“重建同步的封面”，然后同步。",
    "allFine": "所有封面都已在 iPod 上。"
   },
   "go": "为手动添加的歌曲制作封面",
   "goCount": "{n, plural, other {为 # 首手动添加的歌曲制作封面}}",
   "synced": "同步的歌曲从你的电脑获得封面。",
   "allSynced": "这台 iPod 上的歌曲都是同步的。它们的封面来自你的电脑。"
  },
  "extcovers": {
   "hint": "图片来自歌曲本身，或来自歌曲旁边的 cover.jpg 或 folder.jpg。",
   "stop": "停止",
   "stopping": "正在停止…",
   "reading": "正在读取 iPod 上的歌曲…",
   "readingCount": "正在读取 iPod 上的歌曲… {done}/{total}",
   "making": "正在制作封面… {done}/{total}",
   "writing": "正在将封面写入 iPod…",
   "done": "{n, plural, other {已将 # 个封面写入 iPod。}}",
   "leftOut": "{n, plural, other {有 # 个放不下。iPod 会自己制作它能制作的。}}",
   "clashing": "{n, plural, other {有 # 张图片留给 iPod 自己制作：每张的开头和结尾都与另一张相同，iPod 会把它们弄混。}}",
   "undecodable": "{n, plural, other {有 # 张图片无法读取。}}",
   "eject": "推出 iPod，它更新资料库后封面就会出现。",
   "noPictures": "手动添加的歌曲都没有图片，歌曲里和旁边都没有。",
   "allKnown": "iPod 已经有所有手动添加的歌曲的封面。",
   "knownRest": "其余的 iPod 已经有了。",
   "unreadable": "无法读取这些歌曲的图片。没有写入任何内容。",
   "noRoom": "iPod 上没有空间放封面。请腾出一些空间后再试。没有写入任何内容。",
   "stopped": "已停止。没有写入任何内容。",
   "needsRockWheel": "请先安装 RockWheel，因为封面会放入 iPod 上它自己的文件夹中。",
   "errors": {
    "older": "请先更新 RockWheel：这台 iPod 上的版本不接受来自电脑的封面。没有写入任何内容。",
    "read": "无法读取 iPod 上的歌曲。请重新连接它，然后再试。没有写入任何内容。",
    "not_allowed": "macOS 不允许 RockWheel 读取 iPod：请在“系统设置” › “隐私与安全性” › “文件和文件夹” › “RockWheel” › “可移除的宗卷”中允许。没有写入任何内容。",
    "not_allowed_old": "macOS 不允许 RockWheel 读取 iPod：请在“系统偏好设置” › “安全性与隐私” › “隐私” › “文件和文件夹” › “RockWheel” › “可移除的宗卷”中允许。没有写入任何内容。",
    "write": "无法将封面写入 iPod。请重新连接它，然后再试。"
   }
  },
  "damaged": {
   "title": "已损坏的文件",
   "none": "iPod 未发现任何已损坏的文件。",
   "songs": "{n, plural, other {# 首歌曲已损坏。}}",
   "albums": "{n, plural, other {# 张专辑的封面已损坏。}}",
   "both": "{songs, plural, other {# 首歌曲}}和{albums, plural, other {# 张专辑的封面}}已损坏。",
   "pictures": "{n, plural, other {iPod 无法读取 # 张图片。}}",
   "review": "查看…",
   "under": {
    "mac": "RockWheel 会从 iPod 每次连接时写下的日志中找出已损坏的文件。这个列表只保存在这台 Mac 上。",
    "windows": "RockWheel 会从 iPod 每次连接时写下的日志中找出已损坏的文件。这个列表只保存在这台电脑上。",
    "linux": "RockWheel 会从 iPod 每次连接时写下的日志中找出已损坏的文件。这个列表只保存在这台电脑上。"
   }
  },
  "language": {
   "title": "语言",
   "automatic": "自动：{language}"
  }
 },
 "logs": {
  "head": "发送 iPod 的日志",
  "sub": "RockWheel 会把 iPod 上的这些文件放进“下载”文件夹中的一个 zip。zip 由你自己通过电子邮件或在 GitHub 上发送。",
  "what": {
   "health": "错误、电池、睡眠和处理器速度",
   "crash": "崩溃和死机",
   "accessory": "iPod 与汽车、底座或遥控器之间的消息",
   "drive": "磁盘的型号和功能，不含序列号",
   "older": "{name} 的较早条目"
  },
  "tooBig": "超过 1 MB，已略去",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "约 {size}",
  "hide": "略去歌曲名称和路径",
  "named": "{n, plural, =0 {没有一行含有歌曲、专辑或文件的名称。} other {有 # 行含有歌曲、专辑或文件的名称。名称会变成 <song 1>、<album 1> 等。}}",
  "car": "iPod 与汽车之间的消息中的名称也会略去。",
  "githubHides": "用于 GitHub 时总会略去歌曲名称和路径。",
  "note": "发生了什么？（可选）",
  "notePublic": "在 GitHub 上，你的备注是公开的。它会成为 issue 的标题和正文。",
  "placeholder": "例如：打开 Cover Flow 时 iPod 死机了。",
  "preview": "显示要发送的内容",
  "legend": "高亮的词代替了名称。其余内容与 iPod 写下的完全一样。",
  "legendRaw": "这与 iPod 写下的完全一样。",
  "ways": "电子邮件只会发给 RockWheel 的作者。GitHub 上的 issue 及其中的日志任何人都能看到。",
  "cancel": "取消",
  "github": "在 GitHub 上打开 issue",
  "email": "创建电子邮件",
  "done": "完成",
  "reading": "正在读取 iPod 上的日志…",
  "busy": "请等 RockWheel 处理完 iPod，然后再试一次。",
  "readFailed": "无法从 iPod 读取日志。请重新连接它，然后再试一次。",
  "none": "这台 iPod 还没有日志。",
  "saveFailed": "无法将 zip 存储到“下载”文件夹。",
  "saved": "{hidden, select, yes {{zip} 已在“下载”中，略去了歌曲名称和路径。} other {{zip} 已在“下载”中，日志与 iPod 写下的完全一样。}}",
  "mail": {
   "head": "你的电子邮件已准备好",
   "composed": {
    "mac": "“邮件”中有一封发给 RockWheel 作者的新邮件，附有 zip 和你的备注。请检查邮件，然后在“邮件”中点按“发送”。",
    "windows": "你的邮件程序中有一封发给 RockWheel 作者的新邮件，附有 zip 和你的备注。请检查邮件，然后发送。"
   },
   "composedNote": "你的邮件程序中有一封发给 RockWheel 作者的新邮件，附有你的备注。请检查邮件，然后发送。",
   "ifMissing": "如果邮件中没有 zip，请从“下载”文件夹把它拖进去。",
   "dragIn": "请从“下载”文件夹把 zip 拖到邮件中。",
   "anyAccount": "你也可以从任何电子邮件账户把 zip 发送到 {address}。",
   "noApp": "没有打开任何邮件程序。请从任何电子邮件账户把 zip 发送到 {address}。"
  },
  "issue": {
   "head": "在 GitHub 上完成 issue",
   "opened": "浏览器中已打开一个新的 issue。你的备注、iPod 的型号和两个版本都已填好。",
   "noBrowser": "浏览器没有打开。请在 {address} 创建一个 issue，然后把 zip 拖到它的正文中。",
   "steps": [
    "如有要求，请登录 GitHub。",
    "把 zip 从“下载”文件夹拖到 issue 的正文中。",
    "点击 Create。"
   ],
   "publicHead": "issue 是公开的。",
   "public": "任何人都能看到它和其中的日志，因此用于 GitHub 时总会略去歌曲名称和路径。"
  }
 },
 "report": {
  "head": "iPod 上已损坏的文件",
  "sub": "{since, select, none {修复一个文件后，它会在 iPod 下次更新资料库后从这个列表中消失。} other {这些是 iPod 自 {since} 以来发现的。修复一个文件后，它会在 iPod 下次更新资料库后从这个列表中消失。}}",
  "synced": "已同步",
  "syncedSongs": "{n, plural, other {# 首已同步的歌曲}}",
  "how": "{how, select, before {在发出声音前停止} after {开始播放后停止} other {无法读取其标签}}",
  "now": "{now, select, gone {此后已删除} other {此后已替换}}",
  "picture": "{p, select, folder {文件夹的图片} other {歌曲内的图片}}",
  "frozeFile": "一个 {size} 的 {format} 文件",
  "songs": "{n, plural, other {# 首歌曲}}",
  "songsNamed": "{n, plural, other {提到名称的 # 首歌曲}}",
  "allOf": "{n, plural, =1 {文件夹中唯一的歌曲} other {文件夹中全部 # 首歌曲}}",
  "ofIts": "文件夹中 {total, plural, other {# 首歌曲}}中的 {n} 首",
  "more": {
   "songs": "{n, plural, other {再显示 # 首歌曲}}",
   "files": "{n, plural, other {再显示 # 个文件}}",
   "albums": "{n, plural, other {再显示 # 张专辑}}",
   "pictures": "{n, plural, other {再显示 # 张图片}}"
  },
  "named": {
   "plays": "{n, plural, other {iPod 每次只提到几首歌曲的名称，因此另外 # 次失败的播放没有名称。}}",
   "albums": "{total, plural, =1 {iPod 提到了 # 张专辑中 {n} 张的名称。重建一次即可修复。} other {iPod 提到了 # 张专辑中前 {n} 张的名称。重建一次即可全部修复。}}",
   "some": "{total, plural, other {iPod 提到了 # 个中的 {n} 个。它每次只提到几个。请修复这些并推出 iPod。等它更新资料库后再连接，就能看到接下来的那些。}}",
   "list": "{total, plural, other {iPod 的列表提到了 # 个中的 {n} 个。修复这些后，下次更新资料库会列出其余的。}}"
  },
  "groups": {
   "left_out": {
    "title": "未收入资料库的歌曲",
    "text": "{n, plural, =1 {iPod 无法读取这首歌曲的标签，因此不会在“音乐”中显示它。它是未经同步拷贝到 iPod 上的。} other {iPod 无法读取这些歌曲的标签，因此不会在“音乐”中显示它们。它们是未经同步拷贝到 iPod 上的。}}",
    "advice": "请用完好的副本替换它，或删除该文件。iPod 会在下次更新资料库时重新读取。"
   },
   "not_played": {
    "title": "未能播放的歌曲",
    "text": "{n, plural, =1 {由于文件中有错误，iPod 无法播放这首歌曲。} other {由于文件中有错误，iPod 无法播放这些歌曲。}}",
    "advice": {
     "mac": "{has, select, synced {请在这台 Mac 上的“音乐”中播放这首歌曲。如果在那里也无法播放，说明歌曲本身已损坏，请在“音乐”中替换它并同步。如果能播放，请发送 iPod 的日志。} sideloaded {请用完好的副本替换它，或删除该文件。} other {请在这台 Mac 上的“音乐”中播放一首已同步的歌曲。如果在那里也无法播放，说明歌曲本身已损坏，请在“音乐”中替换它并同步。如果能播放，请发送 iPod 的日志。手动添加的文件请用完好的副本替换，或将其删除。}}",
     "windows": "{has, select, synced {请在这台电脑上的 iTunes 中播放这首歌曲。如果在那里也无法播放，说明歌曲本身已损坏，请在 iTunes 中替换它并同步。如果能播放，请发送 iPod 的日志。} sideloaded {请用完好的副本替换它，或删除该文件。} other {请在这台电脑上的 iTunes 中播放一首已同步的歌曲。如果在那里也无法播放，说明歌曲本身已损坏，请在 iTunes 中替换它并同步。如果能播放，请发送 iPod 的日志。手动添加的文件请用完好的副本替换，或将其删除。}}",
     "linux": "{has, select, synced {请在你用来同步的 App 中播放这首歌曲。如果在那里也无法播放，说明歌曲本身已损坏，请在那里替换它并同步。如果能播放，请发送 iPod 的日志。} sideloaded {请用完好的副本替换它，或删除该文件。} other {请在你用来同步的 App 中播放一首已同步的歌曲。如果在那里也无法播放，说明歌曲本身已损坏，请在那里替换它并同步。如果能播放，请发送 iPod 的日志。手动添加的文件请用完好的副本替换，或将其删除。}}"
    }
   },
   "froze": {
    "title": "让 iPod 死机的文件",
    "text": "{n, plural, =1 {iPod 在读取这个文件的标签时死机或重新启动。现在它会把这个文件排除在资料库之外，直到文件发生变化。} other {iPod 在读取这些文件的标签时死机或重新启动。现在它会把它们排除在资料库之外，直到它们发生变化。}}",
    "advice": "请用完好的副本替换它，或删除该文件。"
   },
   "noise": {
    "title": "同步的封面已损坏的专辑",
    "text": "{n, plural, =1 {为这张专辑同步到 iPod 的部分封面已损坏。iPod 如有某个封面的其他完好副本就会显示它，否则不显示封面。} other {为这些专辑同步到 iPod 的部分封面已损坏。iPod 如有某个封面的其他完好副本就会显示它，否则不显示封面。}}",
    "advice": "请在 iPod 上选择“重建同步的封面”，然后同步。这次同步会重新拷贝每个封面，可能需要一些时间。"
   },
   "cant_show": {
    "title": "iPod 无法显示的封面",
    "text": "{n, plural, =1 {这首手动添加的歌曲的图片是 PNG 或渐进式 JPEG，iPod 无法显示这类图片。} other {这些手动添加的歌曲的图片是 PNG 或渐进式 JPEG，iPod 无法显示这类图片。}}",
    "advice": "RockWheel 可以制作 iPod 能显示的副本。"
   },
   "pictures": {
    "title": "iPod 无法读取的图片",
    "text": "{n, plural, =1 {手动添加的歌曲的这张图片已损坏，或者是 iPod 不读取的格式。} other {手动添加的歌曲的这些图片已损坏，或者是 iPod 不读取的格式。}}",
    "advice": "请在图片编辑器中打开这张图片，然后重新存储为 JPEG。"
   }
  },
  "unplugged": "{n, plural, =1 {电脑写入 iPod 后，iPod 有 1 次未经推出就被拔下。请先推出再拔下，因为仍在写入的文件可能会损坏。} other {电脑写入 iPod 后，iPod 有 # 次未经推出就被拔下。请先推出再拔下，因为仍在写入的文件可能会损坏。}}",
  "limits": "这个列表只包含 iPod 注意到的内容。MP3 会越过损坏的部分继续播放，而其他已损坏的歌曲只有在 iPod 播放它们时才会被发现。"
 },
 "lastfm": {
  "send": "将我的播放记录发送到 Last.fm",
  "text": {
   "mac": "连接装有 RockWheel 的 iPod 时，它播放过的歌曲会发送到你的 Last.fm 账户。开启期间，RockWheel 会在菜单栏中显示一个图标。",
   "windows": "连接装有 RockWheel 的 iPod 时，它播放过的歌曲会发送到你的 Last.fm 账户。开启期间，RockWheel 会在通知区域中显示一个图标。"
  },
  "signingIn": "请在浏览器中的 Last.fm 页面上允许 RockWheel，然后回到这里。",
  "openPage": "再次打开页面",
  "cancel": "取消",
  "signInFailed": "登录失败：{error}",
  "failed": "发送失败：{error}",
  "loginFailed": "无法更改登录时启动：{error}",
  "moveFirst": "请先将 RockWheel 移到“应用程序”文件夹：Last.fm 助手会在登录时从 RockWheel 所在的位置启动。",
  "move": "移到“应用程序”",
  "moveFailed": "无法移动 RockWheel：{error}",
  "moveDenied": "macOS 不允许 RockWheel 更改“应用程序”文件夹中的副本。请自己将 RockWheel 拖到那里，或在“系统设置” › “隐私与安全性” › “App 管理”中允许，然后再试一次。",
  "moveNotYours": "“应用程序”文件夹中的 RockWheel 副本属于其他用户或 macOS，这个副本无法替换它。请自己将 RockWheel 拖到那里：“访达”会要求输入你的密码。",
  "logKept": "无法清空 iPod 的日志，因此下次会再次检查其中的播放记录；不会重复发送。",
  "signedIn": "已登录为 {name}",
  "signOut": "退出 Last.fm",
  "atLogin": "登录时启动",
  "notify": "每次发送后通知我",
  "notifyOff": "RockWheel Last.fm 的通知已在“系统设置”中关闭",
  "notifyOffOld": "RockWheel Last.fm 的通知已在“系统偏好设置”中关闭",
  "notifyOpen": "打开通知设置",
  "notifyOpenOld": "打开通知偏好设置",
  "stopped": "发送已停止：在你从这里启动或重新登录前，不会发送任何内容。",
  "start": "启动",
  "signInAgain": "重新登录",
  "waitingPlays": "{n, plural, other {# 条播放记录等待下次发送。}}",
  "tooOld": "{n, plural, other {# 条播放记录超过两周，Last.fm 不接受。}}",
  "ahead": "{n, plural, other {# 条播放记录的日期比这台电脑的时钟晚一天以上：iPod 的时钟可能有误。}}",
  "review": "查看…",
  "aheadSheet": {
   "head": "日期在未来的播放记录",
   "text": "这台电脑的时钟显示 {now}（{zone}）。iPod 记录的这些播放时间晚了一天以上，所以 Last.fm 不会接受：它们留在 iPod 的日志中等待。",
   "logged": "记录时间",
   "song": "歌曲",
   "setAside": "放到一边",
   "keep": "继续等待",
   "note": "放到一边的记录不会发送，副本会保留在这台电脑上。然后请设置 iPod 的时钟。",
   "needsIpod": "请连接 iPod 以将它们放到一边。"
  },
  "agent": {
   "waiting": "正在等待 iPod",
   "sending": "正在发送播放记录到 Last.fm…",
   "sent": "{n, plural, other {{when}已发送 # 条}}",
   "nothing": "{when}：没有新的可发送",
   "allSent": "没有新的播放记录：全部已发送（{when}检查）",
   "when": "{day, select, today {今天 {time}} yesterday {昨天 {time}} other {{date} {time}}}",
   "notSignedIn": "请在 RockWheel 中登录 Last.fm",
   "signInAgain": "Last.fm 要求重新登录",
   "network": "无法连接 Last.fm：稍后重试",
   "dailyLimit": "已达到 Last.fm 每日上限：其余的明天发送",
   "noApi": "此版本无法发送到 Last.fm",
   "failed": "发送失败：请查看 RockWheel",
   "sendNow": "立即发送",
   "open": "打开 RockWheel…",
   "atLogin": "登录时启动",
   "quit": "退出",
   "notifySent": "{n, plural, other {已向 Last.fm 发送 # 条播放记录}}",
   "notifySignIn": "Last.fm 要求重新登录：请打开 RockWheel",
   "notifyAllSent": "没有新的播放记录：已全部发送到 Last.fm",
   "busy": "RockWheel 正在处理 iPod：请一分钟后再试",
   "noIpod": "没有连接装有 RockWheel 的 iPod",
   "unreadable": "无法读取 iPod 的日志：请稍后再试",
   "notAllowed": "macOS 不允许 RockWheel Last.fm 读取 iPod：请在“系统设置” › “隐私与安全性” › “文件和文件夹” › “RockWheel Last.fm” › “可移除的宗卷”中允许",
   "notAllowedOld": "macOS 不允许 RockWheel Last.fm 读取 iPod：请在“系统偏好设置” › “安全性与隐私” › “隐私” › “文件和文件夹” › “RockWheel Last.fm” › “可移除的宗卷”中允许"
  }
 },
 "listenbrainz": {
  "send": "将我的播放记录发送到 ListenBrainz",
  "text": {
   "mac": "连接装有 RockWheel 的 iPod 时，它播放过的歌曲会发送到你的 ListenBrainz 账户。开启期间，RockWheel 会在菜单栏中显示一个图标。",
   "windows": "连接装有 RockWheel 的 iPod 时，它播放过的歌曲会发送到你的 ListenBrainz 账户。开启期间，RockWheel 会在通知区域中显示一个图标。",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "正在检查…",
  "cancel": "取消",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "登录失败：{error}",
  "failed": "发送失败：{error}",
  "signedIn": "已登录为 {name}",
  "signedInAt": "已登录为 {name} ({by})",
  "signOut": "退出 ListenBrainz",
  "sendNow": "立即发送",
  "sending": "正在发送播放记录到 ListenBrainz…",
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
  "downloading": "正在下载更新… {pct}%",
  "installing": "正在安装更新…",
  "failed": "更新未能安装。RockWheel 保持原样。",
  "busy": "请先完成正在进行的操作，然后按“更新”。",
  "moveFirst": "请先将 RockWheel 移到“应用程序”文件夹：在当前位置它无法自行更新。"
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "应用版本 {version}",
  "line": "{version} · {system}",
  "licence": "自由软件：你可以根据 GNU 通用公共许可证第 3 版或更高版本分享和修改它。它的源代码采用 GPL 第 2 版或更高版本；本应用使用 Tauri 的窗口库构建，该库采用 Apache 许可证 2.0，因此本应用整体采用第 3 版或更高版本。",
  "network": "打开时，它会向 GitHub 询问最新的 RockWheel 版本以及这个 App 的最新版本。它只下载该版本的文件，并在你选择“更新”时下载 App 的新版本。RockWheel 本身不会发送任何关于你、这台电脑或你的 iPod 的信息。当你选择“发送日志”时，它会把 iPod 的日志存储为 zip 放在“下载”中，并打开一封电子邮件或 GitHub 上的 issue，其中有你的备注、iPod 的型号、iPod 上 RockWheel 和这个 App 的版本，以及这台电脑的操作系统。由你自己发送。开启“将我的播放记录发送到 Last.fm”后，iPod 播放过的歌曲会发送到你的 Last.fm 账户。",
  "close": "关闭"
 },
 "system": {
  "prompt_check": "RockWheel 想要读取你的 iPod 的磁盘，以查看它启动的是哪个固件。",
  "prompt_install": "RockWheel 想要检查你的 iPod 的磁盘，并准备让它启动 RockWheel。",
  "prompt_prepare": "RockWheel 想要准备你的 iPod 的磁盘，让它启动 RockWheel。",
  "prompt_convert": "RockWheel 想要抹掉 iPod 的磁盘，将其格式化为 Windows 格式，并准备好启动 RockWheel。",
  "prompt_admin_read": "RockWheel 想要直接读取你的 iPod 的磁盘。",
  "prompt_admin_prepare": "RockWheel 想要准备你的 iPod 的磁盘，让它启动 RockWheel。",
  "prompt_admin_convert": "RockWheel 想要抹掉 iPod 的磁盘并将其格式化为 Windows 格式。",
  "picker_title": "选择 RockWheel 的版本文件夹，或包含 rockbox.zip 的构建文件夹",
  "aside_title": "要重命名 .rockbox 文件夹吗？",
  "aside_text": "此 iPod 上的 .rockbox 文件夹不是 RockWheel 的。它将被重命名为 .rockbox-old- 加上今天的日期，并保留在 iPod 上。其中的设置和数据库不会转到 RockWheel。",
  "aside_rename": "重命名并安装",
  "aside_cancel": "取消",
  "plist_apple_events": "RockWheel 会从“音乐”读取你的播放列表文件夹，以便在你的 iPod 上显示它们。",
  "plist_removable_volumes": "RockWheel 会读取你的 iPod 上装有哪个版本的固件。",
  "menu_about": "关于 RockWheel",
  "menu_services": "服务",
  "menu_hide": "隐藏 RockWheel",
  "menu_hide_others": "隐藏其他",
  "menu_show_all": "全部显示",
  "menu_quit": "退出 RockWheel",
  "menu_file": "文件",
  "menu_close_window": "关闭窗口",
  "menu_edit": "编辑",
  "menu_undo": "撤销",
  "menu_redo": "重做",
  "menu_cut": "剪切",
  "menu_copy": "拷贝",
  "menu_paste": "粘贴",
  "menu_select_all": "全选",
  "menu_view": "显示",
  "menu_fullscreen": "进入全屏幕",
  "menu_window": "窗口",
  "menu_minimize": "最小化",
  "menu_zoom": "缩放",
  "menu_help": "帮助",
  "menu_send_logs": "发送 iPod 日志…",
  "prompt_remove": "RockWheel 想从你的 iPod 磁盘中移除它的引导程序。"
 },
 "eject": {
  "button": "推出 iPod",
  "label": "推出 iPod",
  "ejecting": {
   "mac": "正在推出…",
   "windows": "正在安全删除…"
  },
  "head": {
   "mac": "iPod 已推出",
   "windows": "iPod 已安全删除"
  },
  "text": "现在可以拔下它了。RockWheel 会在启动时、进度条运行期间更新资料库。",
  "textPlain": "现在可以拔下它了。",
  "busy": {
   "mac": "{pid, select, none {{by} 正在使用 iPod，因此未能推出。请退出它，或稍等片刻，然后再试一次。} other {{by} (PID {pid}) 正在使用 iPod，因此未能推出。请退出它，或稍等片刻，然后再试一次。}}",
   "windows": "{pid, select, none {{by} 正在使用 iPod，因此未能安全删除。请退出它，或稍等片刻，然后再试一次。} other {{by} (PID {pid}) 正在使用 iPod，因此未能安全删除。请退出它，或稍等片刻，然后再试一次。}}"
  },
  "busyUnknown": {
   "mac": "有程序正在使用 iPod，因此未能推出。请关闭 iPod 上打开的所有窗口，稍等片刻，然后再试一次。",
   "windows": "有程序正在使用 iPod，因此未能安全删除。请关闭 iPod 上打开的所有窗口，稍等片刻，然后再试一次。"
  },
  "failed": {
   "mac": "无法推出 iPod：{error}",
   "windows": "无法安全删除 iPod：{error}"
  }
 },
 "digitGroup": "1,234 12,345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel 需要 Windows 格式（FAT32）。改为这种格式会抹掉 iPod 上的所有内容；RockWheel 安装好后，与 iTunes 同步即可找回音乐。",
  "linux": "RockWheel 需要 Windows 格式（FAT32）。改为这种格式会抹掉 iPod 上的所有内容；RockWheel 安装好后，与 Mac 上的“访达”或 PC 上的 iTunes 同步即可找回音乐。"
 },
 "misplacedHead": "这台 iPod 的音乐宗卷不在 iPod classic 需要的位置",
 "misplacedText": "RockWheel 只能从 Apple 放置宗卷的位置启动。在那里重新格式化会抹掉 iPod 上的所有内容。",
 "diskModeHead": "请先让 iPod 以 Apple 的磁盘模式启动",
 "diskModeText": "关闭 iPod（按住 Play）。打开它，并立即按住中央按钮和 Play，直到出现磁盘模式画面。然后连接它。",
 "unfinishedHead": "iPod 改为 Windows 格式的过程没有完成",
 "unfinishedText": "RockWheel 可以再做一次；这会抹掉 iPod。不要在 Windows 中格式化它。",
 "versionAsk": {
  "head": "RockWheel 无法读取这台 iPod 上是哪个版本的 Apple 软件",
  "text": "在 iPod 上打开“设置 › 关于本机”。“版本”一行必须显示 {needs}。",
  "yes": "显示 {needs}"
 },
 "bootloaderReplace": "RockWheel 的引导程序会取代 Rockbox 的：它会安静地启动，Hold 会启动 Apple 的软件。",
 "bootloaderReplaceLater": "如果 iPod 上有 Rockbox 的引导程序，它会一直保留，直到你在文件拷贝完成后选择“重新安装引导程序…”。RockWheel 的引导程序会安静地启动，Hold 会启动 Apple 的软件。",
 "reinstall": {
  "button": "重新安装引导程序…"
 },
 "remove": {
  "button": "移除 RockWheel…",
  "head": "要从这台 iPod 移除 RockWheel 吗？",
  "text": {
   "mac": "iPod 将再次启动 Apple 的软件。你的音乐会保留。RockWheel 的文件夹也会保留：如果需要，可在“访达”中删除。",
   "windows": "iPod 将再次启动 Apple 的软件。你的音乐会保留。RockWheel 的文件夹也会保留：如果需要，可在文件资源管理器中删除。",
   "linux": "iPod 将再次启动 Apple 的软件。你的音乐会保留。RockWheel 的文件夹也会保留：如果需要，可在文件管理器中删除。"
  },
  "go": "移除",
  "done": "RockWheel 已移除",
  "doneText": "从现在起，iPod 会启动 Apple 的软件。你的音乐仍在上面。"
 },
 "dfu": {
  "head": "让 iPod 进入更新模式",
  "why": "RockWheel 的引导程序会写入 iPod 自身的存储器，与 Apple 的软件并存。",
  "whyRemove": "RockWheel 的引导程序会从 iPod 自身的存储器中移除，Apple 的软件会像以前一样启动。",
  "steps": [
   "保持 iPod 连接。",
   "把 Hold 开关打开，再关闭。",
   "按住 Menu 和中央按钮。大约 6 秒后 iPod 会重新启动。",
   "继续按住大约 8 秒，直到屏幕保持黑色。然后松开。"
  ],
  "waiting": "正在等待处于更新模式的 iPod…",
  "release": "松开按钮。",
  "sending": "正在发送 RockWheel 的引导程序",
  "sendingRemove": "正在移除 RockWheel 的引导程序",
  "listen": "你会听到一声短促的高音，然后是一低一高两声，iPod 随即重新启动。",
  "restarting": "iPod 正在重新启动",
  "done": "RockWheel 的引导程序已安装",
  "linuxAsk": "系统会询问一次你的密码，以便 RockWheel 在这台电脑重新启动之前可以使用 iPod 的更新模式。",
  "refused": "iPod 没有接受引导程序，它会像以前一样启动。你听到的是一声低音，还是两声？",
  "oneTone": "一声",
  "twoTones": "两声",
  "refusedOne": "没有更改任何内容。按住 Menu 和中央按钮直到 iPod 重新启动，然后再试一次。",
  "refusedTwo": "iPod 的存储器中没有它的空间。请发送日志；没有更改任何内容。",
  "outcomes": {
   "taken_over": {
    "mac": "你的 Mac 先接管了 iPod。iPod 进入更新模式片刻之后，macOS 会把 Apple 的恢复程序载入其中，这时 RockWheel 就无法使用它。没有更改任何内容。按住 Menu 和中央按钮直到 iPod 重新启动，然后再试一次。",
    "windows": "你的 PC 先接管了 iPod。iPod 进入更新模式片刻之后，Windows 会把 Apple 的恢复程序载入其中，这时 RockWheel 就无法使用它。没有更改任何内容。按住 Menu 和中央按钮直到 iPod 重新启动，然后再试一次。"
   },
   "not_sent": "引导程序没有到达 iPod。没有更改任何内容。按住 Menu 和中央按钮直到 iPod 重新启动，然后再试一次。",
   "damaged": "iPod 的启动存储器可能已损坏。请在“访达”或 iTunes 中恢复它：这会抹掉它。同步后音乐会回来。",
   "no_return": "iPod 没有回来。如果它的屏幕显示 RockWheel，说明引导程序已安装：在 iPod 上选择“同步”，或把“设置 › 连接 › USB”设为“同步”。",
   "no_device": "iPod 没有以更新模式出现。请再试一次这些步骤。",
   "driver_missing": "Windows 没有 iPod 更新模式的驱动程序。请从 Apple 网站安装 iTunes，然后再试一次。",
   "permission": "RockWheel 未获准使用 iPod 的更新模式。",
   "several_devices": "有不止一台设备处于更新模式。只让这台 iPod 保持连接，然后再试一次。",
   "other_ipod": "当时连接着另一台 iPod，所以什么都没有发送。只让这台 iPod 保持连接，然后再试一次。",
   "wrong_image": "这些文件中的引导程序不是这个 RockWheel 发送的那种。没有更改任何内容。"
  }
 }
});
