// RockWheel's window in ja: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("ja", {
 "checkButton": "iPodを確認",
 "checking": "確認中…",
 "fromFolder": "フォルダからインストール…",
 "footChecks": "開くたびに新しいバージョンを確認します",
 "about": "情報",
 "sendLogs": "ログを送信…",
 "showIn": {
  "mac": "Finderに表示",
  "windows": "エクスプローラーで表示",
  "linux": "フォルダで表示"
 },
 "download": "{mb} MBのダウンロード",
 "searching": "iPodを探しています…",
 "connectHead": "iPodを接続してください",
 "connectText": {
  "mac": "ケーブルで接続してください。純正ファームウェアならFinderに表示されます。表示されない場合は、先にFinderでディスクとして使用を有効にしてください。",
  "windows": "ケーブルで接続してください。純正ファームウェアならエクスプローラーに表示されます。表示されない場合は、先にiTunesで「ディスクとして使用する」をオンにしてください。",
  "linux": "ケーブルで接続してください。純正ファームウェアならファイルマネージャに表示されるはずです。表示されない場合は、先にMacのFinderかPCのiTunesで、ディスクとして使用する設定をオンにしてください。"
 },
 "moreHead": "複数のiPodが接続されています",
 "moreText": "{n, plural, other {#台のiPodが接続されています。インストール先の1台だけを残してください。}}",
 "macHead": {
  "mac": "このiPodはMac用にフォーマットされています",
  "windows": "このiPodはWindows用にフォーマットされていません"
 },
 "macText": {
  "mac": "RockWheelにはWindowsフォーマット（FAT32）が必要です。変更するとiPodの中身はすべて消去されます。RockWheelのインストール後にFinderと同期すれば、音楽は戻ります。",
  "windows": "RockWheelにはWindows形式（FAT32）が必要です。このPCのiTunesでiPodを復元してください。FAT32でフォーマットされ、内容は消去されます。先に同期してから、RockWheelをインストールしてください。",
  "linux": "RockWheelにはWindowsのフォーマット（FAT32）が必要ですが、Linux版のこのアプリはまだフォーマットを変更できません。WindowsパソコンのiTunesでiPodを復元するか（FAT32でフォーマットされ、消去されます）、MacのRockWheelで変更してください。そのあとRockWheelをインストールしてください。"
 },
 "eraseHint": "次の画面でERASEと入力するまで、何も消去されません。",
 "erase": {
  "head": "このiPodをRockWheel用に消去しますか？",
  "text": "{name, select, none {iPodをWindowsフォーマット（FAT32）に変更すると、音楽、写真、Podcast、保存しているファイルなど、すべてが消去されます。} other {「{name}」をWindowsフォーマット（FAT32）に変更すると、音楽、写真、Podcast、保存しているファイルなど、すべてが消去されます。}}",
  "steps": {
   "mac": [
    "先にFinderと同期してください。前回の同期以降の再生回数と評価は、そうしないとMacに届きません。",
    "RockWheelのインストール後にもう一度同期してください。音楽はMacから戻ります。iPodにしかない写真やファイルは戻りません。"
   ],
   "windows": [
    "まずiTunesと同期してください。前回の同期以降の再生回数と評価は、こうしないとPCに届きません。",
    "RockWheelのインストール後にもう一度同期してください。音楽はPCから戻ります。iPodにしかない写真やファイルは戻りません。"
   ],
   "linux": [
    "まず、このiPodと同期しているコンピュータのFinderかiTunesで同期してください。前回の同期以降の再生回数と評価は、こうしないとそのコンピュータに届きません。",
    "RockWheelのインストール後に、そこでもう一度同期してください。音楽が戻ります。iPodにしかない写真やファイルは戻りません。"
   ]
  },
  "stays": "{model, select, photo {iPod photoにはAppleのソフトウェアがRockWheelと並んで残ります。} classic {iPod classicにはAppleのソフトウェアがRockWheelと並んで残ります。} other {iPod VideoにはAppleのソフトウェアがRockWheelと並んで残ります。}}",
  "label": "確認のためERASEと入力",
  "note": {
   "mac": "何かを消去する前にmacOSがパスワードを尋ねます。RockWheelが完了を伝えるまでiPodを接続したままにしてください。",
   "windows": "何かを消去する前にWindowsが許可を求めます。RockWheelが完了を伝えるまでiPodを接続したままにしてください。",
   "linux": "何かを消去する前にシステムがパスワードを尋ねます。RockWheelが完了を伝えるまでiPodを接続したままにしてください。"
  },
  "cancel": "キャンセル",
  "button": "消去してインストール"
 },
 "noVolumeHead": "iPodのミュージックボリュームが見つかりません",
 "noVolumeText": {
  "mac": "MacはiPodを認識していますが、ミュージックボリュームをマウントしていません。少し待つか、取り外してもう一度接続してください。それでも表示されない場合（途中で止まった消去のあとなど）は、FinderでiPodを復元してください。iPodを選択して「iPodを復元」をクリックします。",
  "windows": "WindowsはiPodを認識していますが、ドライブ文字を割り当てていません。Mac用にフォーマットされている可能性があります。「iPodを確認」で分かります。",
  "linux": "LinuxはiPodを認識していますが、ミュージックのボリュームをマウントしていません。ファイルマネージャでiPodを開くか、いったん外してもう一度接続してください。"
 },
 "cantReadText": {
  "mac": "RockWheelはiPodの読み取りを許可されていません。システム設定 › プライバシーとセキュリティ › ファイルとフォルダ › リムーバブルボリュームで許可してください。",
  "windows": "RockWheelはiPodのドライブを読み取れませんでした。",
  "linux": "RockWheelはiPodのドライブを読み取れませんでした。"
 },
 "classicRemountText": {
  "mac": "iPodのミュージックのボリュームは、RockWheelが使えない形でマウントされています。開始するとRockWheelがマウントし直します。",
  "windows": "iPodのミュージックのボリュームは、RockWheelが使えない形でマウントされています。開始するとRockWheelがマウントし直します。",
  "linux": "iPodのミュージックのボリュームは、RockWheelが使えない形でマウントされています。開始するとRockWheelがマウントし直します。Linuxがパスワードを求めることがあります。"
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size}・空き {free}}}",
 "gb": "{n} GB",
 "noDevice": "iPodなし",
 "onYourIpod": "お使いのiPod",
 "latest": "最新",
 "available": "利用可能",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "純正ファームウェアのみ",
 "kindDev": "開発ビルド",
 "kindUnfinished": "アップデート未完了",
 "kindOther": "別のプレーヤー用ファームウェア（{target}）",
 "noRockWheel": "なし",
 "versionUnknown": "不明",
 "latestUnknown": "—",
 "latestOffline": "確認できませんでした",
 "latestChecking": "確認中…",
 "noRelease": {
  "offline": "このコンピュータはオフラインのため、RockWheelをダウンロードできません。インターネット接続を確認して、もう一度お試しください。",
  "unreachable": "GitHubに接続できなかったため、RockWheelをダウンロードできません。インターネット接続を確認して、もう一度お試しください。",
  "answered": "GitHubがエラーを返したため（HTTP {status}）、RockWheelをダウンロードできません。しばらくしてからお試しください。"
 },
 "offers": {
  "install": "RockWheel {to}をインストールできます。音楽はiPodに残り、純正ファームウェアも残ります。",
  "rockbox": "Rockboxです。その設定は.rockbox-oldというフォルダに保管されます。",
  "update": "アップデート {from} → {to} があります。設定、ライブラリ、再生回数はそのまま残ります。",
  "up_to_date": "iPodには最新リリースの{version}が入っています。",
  "newer": "{version}は最新リリース{latest}より新しいバージョンです。",
  "development_build": "開発ビルドです。リリースは自動では提案されません。",
  "unknown_version": "RockWheelですが、バージョンを読み取れません。",
  "no_release": "",
  "not_supported": "このiPodはサポートされていません。RockWheelはiPod Video（第5世代、第5.5世代）とiPod photoで動作します。",
  "no_build": "最新リリース{version}には、このiPod用のRockWheelがありません。",
  "finish": "{to}へのアップデートが完了していません。完了するまで、iPodは以前のバージョンで起動します。"
 },
 "go": {
  "install": "RockWheel {to}をインストール",
  "update": "{to}にアップデート",
  "reinstall": "{version}を再インストール",
  "finish": "{to}へのアップデートを完了",
  "erase": "消去してRockWheelをインストール…",
  "remount": "マウントし直して続ける"
 },
 "passwordNote": {
  "mac": "iPodのディスクを読むため、macOSがパスワードを求めます。「iPodを確認」は何も書き込みません。",
  "windows": "iPodのディスクを読むため、Windowsが許可を求めます。「iPodを確認」は何も書き込みません。",
  "linux": "iPodのディスクを開くため、システムがパスワードを求めます。「iPodを確認」は何も書き込みません。"
 },
 "goNote": {
  "mac": "iPodのディスクを確認するため、macOSがパスワードを1回求めます。",
  "windows": "iPodのディスクを確認するため、Windowsが許可を1回求めます。",
  "linux": "iPodのディスクを開くため、システムがパスワードを求めます。"
 },
 "cancelledNote": {
  "mac": "キャンセルしました。何も変更されていません。",
  "windows": "キャンセルしました。何も変更されていません。",
  "linux": "キャンセルしました。何も変更されていません。このアカウントにまだパスワードを設定していない場合は（新しいSteam Deckなど）、Konsoleを開いてpasswdと入力してください。"
 },
 "resultHead": "確認結果",
 "resultRaw": "詳しいレポート",
 "cancelled": {
  "mac": "確認はキャンセルされました。何も読み取っていません。",
  "windows": "確認はキャンセルされました。何も読み取っていません。",
  "linux": "確認はキャンセルされました。何も読み取っていません。このアカウントにまだパスワードを設定していない場合は（新しいSteam Deckなど）、Konsoleを開いてpasswdと入力してください。"
 },
 "failed": "確認できませんでした：{error}",
 "rows": {
  "model": "モデル",
  "format": "形式",
  "bootloader": "ブートローダ",
  "partition": "ファームウェアパーティション",
  "sector": "セクタサイズ",
  "osos": "メインのファームウェアイメージ",
  "next": "次のイメージ",
  "gap": "ブートローダの後の空き",
  "maxBoot": "そのまま収まる最大のブートローダ",
  "method": "読み取り方法",
  "patcherError": "ipodpatcher",
  "directError": "直接読み取り",
  "refused": "拒否"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "別のiPod（モデル {number}）",
 "formatWin": "Windows（FAT32）、「winpod」",
 "formatMac": "Mac（HFS+）、「macpod」",
 "bootloaderYes": "{name, select, none {インストール済み、{n, plural, other {#バイト}}} other {インストール済み、{n, plural, other {#バイト}}（{name}）}}",
 "bootloaderNo": "インストールされていません",
 "bootloaderUnknown": "不明：ディスクを読み取れませんでした",
 "bytes": "{n, plural, other {#バイト}}",
 "osos": "{offset}から、長さ{length}、ブートローダは+{entry}",
 "methods": {
  "authopen": "macOSのauthopen",
  "direct": "直接読み取り",
  "helper": "ヘルパー",
  "classic": "iPod自身のファイル"
 },
 "run": {
  "headUpdate": "{version}にアップデート中",
  "headFinish": "{version}へのアップデートを完了しています",
  "headFolder": "フォルダからインストール中",
  "sub": "iPodを接続したままにしてください。",
  "files": {
   "now": "{version}をダウンロード中",
   "nowFolder": "ファイルを確認中",
   "done": "ダウンロードして確認しました",
   "doneFolder": "ファイルを確認しました"
  },
  "ipod": {
   "now": "iPodを確認中",
   "nowNote": {
    "mac": "macOSがパスワードを求めます",
    "windows": "Windowsが許可を求めます",
    "linux": "システムがパスワードを求めます"
   },
   "done": "iPodを確認しました",
   "doneNote": "{model, select, photo {iPod photo、アップデートの準備ができています} classic {iPod classic、アップデートの準備ができています} other {iPod Video、アップデートの準備ができています}}",
   "doneNoteFirst": "{model, select, photo {iPod photo、RockWheelの準備ができています} classic {iPod classic、RockWheelの準備ができています} other {iPod Video、RockWheelの準備ができています}}"
  },
  "erase": {
   "now": "iPodを消去してWindows用にフォーマットしています",
   "nowNote": "iPodを取り外さないでください",
   "done": "消去してWindows用にフォーマットしました",
   "checked": "{model, select, photo {iPod photo、Mac用フォーマット} classic {iPod classic、フォーマットの準備ができています} other {iPod Video、Mac用フォーマット}}"
  },
  "prepare": {
   "now": "RockWheelを起動できるようiPodを準備中",
   "nowNote": {
    "mac": "",
    "windows": "Windowsがもう一度許可を求めます"
   },
   "done": "iPodはRockWheelを起動できます",
   "doneNote": "iPod本来のファームウェアも残ります"
  },
  "copy": "RockWheel {version}をコピー中",
  "check": "コピーを確認中",
  "eject": {
   "mac": "取り出し中",
   "windows": "安全に取り外し中"
  },
  "filesOf": "{total, plural, other {{done}/#ファイル}}",
  "mbOf": "{done}/{total} MB",
  "stop": "停止",
  "stopping": "このファイルの後で停止します…"
 },
 "done": {
  "head": "RockWheel {version}がiPodに入りました",
  "ejected": {
   "mac": "iPodは取り出されました。",
   "windows": "iPodは安全に取り外せます。"
  },
  "next": "iPodを外してください。自動で{version}として再起動します。",
  "firstSteps": {
   "mac": [
    "iPodを外してください。自動で再起動しない場合は、再起動するまでMenuと中央ボタンを押し続けてください。",
    "もう一度接続してください。FinderにiPodとして表示されます。そこから音楽を同期してください。Finderで「復元」を選ばないでください。iPodが消去され、RockWheelも削除されます。",
    "外してください。進行状況バーが表示されている間にライブラリが読み込まれます。"
   ],
   "windows": [
    "iPodを外してください。自動で再起動しない場合は、再起動するまでMenuと中央ボタンを押し続けてください。",
    "もう一度接続してください。iTunesにiPodとして表示されます。そこから音楽を同期してください。iTunesで「復元」を選ばないでください。iPodが消去され、RockWheelも削除されます。",
    "外してください。進行状況バーが表示されている間にライブラリが読み込まれます。"
   ],
   "linux": [
    "iPodを外してください。自動で再起動しない場合は、再起動するまでMenuと中央ボタンを押し続けてください。",
    "もう一度接続してください。MacのFinderかPCのiTunesで音楽を同期するか、ファイルマネージャで曲をコピーしてください。iPodがライブラリに追加します。復元はしないでください。iPodが消去され、RockWheelも削除されます。",
    "外してください。進行状況バーが表示されている間にライブラリが読み込まれます。"
   ]
  },
  "convertedStep": "もう一度接続してください。FinderにiPodとして表示されます。そこで同期すると、音楽がMacから戻ります。Finderで「復元」を選ばないでください。iPodが消去され、RockWheelも削除されます。",
  "firstNote": "{model, select, photo {代わりに純正ファームウェアを起動するには、起動中にHoldスイッチをオンにしてください。} classic {代わりにAppleのソフトウェアを起動するには、起動中にHoldスイッチをオンにしてください。} other {代わりに純正ファームウェアを起動するには（ビデオを見るときなど）、起動中にHoldスイッチをオンにしてください。}}",
  "rewritten": "{n, plural, other {#個のファイルを2回書き込みました：最初のコピーが同じに読み戻せなかったためです。}}",
  "gamesMissing": "これらのファイルには追加ゲームがないため、ゲームはそのままです。",
  "button": "完了",
  "classicNote": {
   "mac": "Finderで「アップデート」や「復元」を選ばないでください。アップデートするとRockWheelのブートローダが消え、復元するとiPodが消去されます。",
   "windows": "iTunesで「アップデート」や「復元」を選ばないでください。アップデートするとRockWheelのブートローダが消え、復元するとiPodが消去されます。",
   "linux": "FinderやiTunesで「アップデート」や「復元」を選ばないでください。アップデートするとRockWheelのブートローダが消え、復元するとiPodが消去されます。"
  },
  "bootloaderOffered": "このiPodのブートローダは、まだRockWheelのものではないかもしれません。「ブートローダを再インストール…」で、iPodのアップデートモードからインストールできます。",
  "bootloaderIfApple": "iPodを外してください。ファイルはアップデートされています。そのあとAppleのソフトウェアが起動した場合は、「ブートローダを再インストール…」でRockWheelのブートローダをインストールできます。",
  "rockboxBootloaderStays": "iPodを外してください。ファイルはアップデートされ、Rockboxのブートローダがある場合はそれがファイルを起動します。「ブートローダを再インストール…」で、それをRockWheelのブートローダに置き換えられます。代わりにAppleのソフトウェアが起動する場合も、これでインストールできます。",
  "descriptionUnread": {
   "mac": "FinderにはこのiPodが120 GBのモデルとして表示されます。今回、RockWheelはiPodが自身をどう説明しているかを読み取れませんでした。直すには、Appleのディスクモードでもう一度接続してRockWheelを実行してください。",
   "windows": "iTunesにはこのiPodが120 GBのモデルとして表示されます。今回、RockWheelはiPodが自身をどう説明しているかを読み取れませんでした。直すには、Appleのディスクモードでもう一度接続してRockWheelを実行し、Windowsに尋ねられたら許可してください。",
   "linux": "FinderとiTunesにはこのiPodが120 GBのモデルとして表示されます。今回、RockWheelはiPodが自身をどう説明しているかを読み取れませんでした。直すには、Appleのディスクモードでもう一度接続してRockWheelを実行し、求められたらパスワードを入力してください。"
  },
  "descriptionUnsaved": {
   "mac": "FinderにはこのiPodが120 GBのモデルとして表示されます。RockWheelはiPodが自身をどう説明しているかを保存できませんでした。",
   "windows": "iTunesにはこのiPodが120 GBのモデルとして表示されます。RockWheelはiPodが自身をどう説明しているかを保存できませんでした。",
   "linux": "FinderとiTunesにはこのiPodが120 GBのモデルとして表示されます。RockWheelはiPodが自身をどう説明しているかを保存できませんでした。"
  }
 },
 "errors": {
  "no_room": {
   "head": "iPodの空き容量があと{short_mb} MB必要です",
   "text": {
    "mac": "空き容量を作って（Finderでいくつかアルバムを削除して）もう一度お試しください。iPodは何も変更されていません。",
    "windows": "空き容量を作って（iTunesでいくつかアルバムを削除して）もう一度お試しください。iPodは何も変更されていません。",
    "linux": "空き容量を増やして（iPodから音楽を少し削除して）、もう一度試してください。iPodでは何も変更されていません。"
   }
  },
  "download": {
   "head": "RockWheelをダウンロードできませんでした",
   "text": "インターネット接続を確認して「続ける」を押してください。"
  },
  "damaged": {
   "head": "ダウンロードが壊れています",
   "text": "チェックサムが一致しないため、何もコピーしていません。しばらくしてからお試しください。"
  },
  "unknown_bootloader": {
   "head": "ブートローダが想定のものではありません",
   "text": "このリリースのブートローダはこのアプリが知らないものです。何もコピーしていません。"
  },
  "missing": {
   "head": "そのフォルダにはこのiPod用のRockWheelがありません",
   "text": "RockWheelのリリースフォルダか、rockbox.zipのあるビルドフォルダを選んでください。"
  },
  "no_build": {
   "head": "このリリースにはこのiPod用のRockWheelがありません",
   "text": "このiPod用のRockWheelが入ったフォルダからインストールするか、それを含むリリースをお待ちください。何も変更されていません。"
  },
  "archive": {
   "head": "ファイルを読み取れません",
   "text": "ファームウェアのアーカイブが壊れているか、このiPod用のRockWheelではありません。何もコピーしていません。"
  },
  "files": {
   "head": "ファイルを読み取れません",
   "text": "issue用にレポートをコピーしてください。"
  },
  "no_ipod": {
   "head": "iPodが接続されていません",
   "text": "接続して「続ける」を押してください。"
  },
  "no_volume": {
   "head": "iPodのミュージックボリュームが見つかりません",
   "text": "少し待つか、iPodを外してもう一度接続してから「続ける」を押してください。"
  },
  "more_than_one": {
   "head": "複数のiPodが接続されています",
   "text": "インストール先の1台だけを残してください。"
  },
  "mac_formatted": {
   "head": {
    "mac": "このiPodはMac用にフォーマットされています",
    "windows": "このiPodはWindows用にフォーマットされていません"
   },
   "text": {
    "mac": "RockWheelにはWindowsフォーマット（FAT32）が必要です。戻って「消去してRockWheelをインストール…」を選ぶと変更できます。何も変更されていません。",
    "windows": "RockWheelにはWindows形式（FAT32）が必要です。このPCのiTunesでiPodを復元してください。FAT32でフォーマットされ、内容は消去されます。何も変更されていません。",
    "linux": "RockWheelにはWindowsのフォーマット（FAT32）が必要ですが、Linux版のこのアプリはまだフォーマットを変更できません。WindowsパソコンのiTunesでiPodを復元するか、MacのRockWheelで変更してください。何も変更されていません。"
   }
  },
  "erase_failed": {
   "head": "iPodを消去できませんでした",
   "text": "新しいフォーマットは書き込まれませんでした。iPodは以前のまま、Mac用フォーマットで音楽もそのままです。接続し直して、もう一度試してください。"
  },
  "erase_half": {
   "head": "iPodが中途半端に消去されました",
   "text": "ディスクにはどちらのフォーマットも完全には残っていません。Finderで復元してください。iPodを選択して「iPodを復元」をクリックすると、AppleのソフトウェアとMac用フォーマットに戻ります。そのあとRockWheelをもう一度実行してください。FinderにiPodが表示されない場合は、先にディスクモードにしてください。再起動するまでMenuとSelectを押し続け、続けてSelectとPlayを押し続けます。"
  },
  "format_failed": {
   "head": "iPodをフォーマットできませんでした",
   "text": "iPodは消去されましたが、新しい音楽用ボリュームを書き込めませんでした。Finderで復元してください。iPodを選択して「iPodを復元」をクリックします。そのあとRockWheelをもう一度実行してください。"
  },
  "erase_not_seen": {
   "head": "MacがiPodの新しいフォーマットを認識していません",
   "text": "iPodは消去されてWindows用にフォーマットされ、Appleのソフトウェアは引き続き起動します。いったん取り外して接続し直し、RockWheelを実行してください。そこからインストールが続きます。RockWheelのインストール後にiPodをFinderと同期すると、音楽が戻ります。"
  },
  "convert_refused": {
   "head": "RockWheelはこのiPodのフォーマットを変更できません",
   "text": "ディスクの構成が、RockWheelがiPod Video、photo、classicに想定するものと異なるため、何も消去していません。issue用にレポートをコピーしてください。"
  },
  "not_supported": {
   "head": "このiPodはサポートされていません",
   "text": "RockWheelはiPod Video（第5世代、第5.5世代）、iPod photo、iPod classicで動作します。何も変更されていません。"
  },
  "not_supported_layout": {
   "head": "このiPodはサポートされていません",
   "text": {
    "mac": "RockWheelはiPod Video（第5世代、第5.5世代）とiPod photoで動作しますが、このiPodのディスクはそれらと同じ構成ではありません。そのどちらかである場合は、Finderで復元してから（iPodは消去されます）、RockWheelをインストールしてください。何も変更されていません。",
    "windows": "RockWheelはiPod Video（第5世代、第5.5世代）とiPod photoで動作しますが、このiPodのディスクはそれらと同じ構成ではありません。そのどちらかである場合は、iTunesまたはApple Devicesで復元してから（iPodは消去されます）、RockWheelをインストールしてください。何も変更されていません。",
    "linux": "RockWheelはiPod Video（第5世代と第5.5世代）とiPod photoで動きますが、このiPodのディスクはそれらと同じ構成ではありません。そのどちらかであれば、MacのFinderかPCのiTunesで復元してから（消去されます）、RockWheelをインストールしてください。何も変更されていません。"
   }
  },
  "old_firmware": {
   "head": "このiPodには先にAppleの最新ソフトウェアが必要です",
   "text": {
    "mac": "このiPodのAppleソフトウェアは{has}で、RockWheelには{needs}が必要です。FinderでiPodを選び、「復元」ではなく「アップデート」をクリックしてください（アップデートなら音楽はそのままです）。そのあとRockWheelをもう一度実行してください。何も変更されていません。",
    "windows": "このiPodのAppleソフトウェアは{has}で、RockWheelには{needs}が必要です。iTunesでiPodを選び、「復元」ではなく「アップデート」をクリックしてください（アップデートなら音楽はそのままです）。そのあとRockWheelをもう一度実行してください。何も変更されていません。",
    "linux": "このiPodのAppleソフトウェアは{has}で、RockWheelには{needs}が必要です。MacのFinderかPCのiTunesでiPodを選び、「復元」ではなく「アップデート」をクリックしてください（アップデートなら音楽はそのままです）。そのあとRockWheelをもう一度実行してください。何も変更されていません。"
   },
   "classicWhy": "RockWheelを入れる前にアップデートしてください。あとでアップデートするとRockWheelのブートローダが消えます。"
  },
  "unreadable": {
   "head": "iPodを読み取れません",
   "text": "接続し直して「続ける」を押してください。"
  },
  "not_allowed": {
   "head": "パスワードが受け付けられませんでした",
   "text": {
    "mac": "iPodのディスクを読んで準備するには管理者のパスワードが必要です。何も変更されていません。",
    "windows": "iPodのディスクを読んで準備するには管理者のパスワードが必要です。何も変更されていません。",
    "linux": "iPodのディスクを読んで準備するには管理者のパスワードが必要です。何も変更されていません。このアカウントにまだパスワードを設定していない場合は（新しいSteam Deckなど）、Konsoleを開いてpasswdと入力してください。"
   }
  },
  "no_password": {
   "head": "システムがパスワードを求められませんでした",
   "text": "iPodのディスクを開くにはパスワードが必要です。Steam Deckでは先に設定してください。Konsoleを開いてpasswdと入力します。そのあともう一度試してください。何も変更されていません。"
  },
  "no_udisks": {
   "head": "RockWheelにはudisks2が必要です",
   "text": "RockWheelはudisks2を通じてiPodを見つけて開きますが、このコンピュータではudisks2が動いていません。システムのudisks2パッケージをインストールするか、ターミナルでスクリプトを使ってRockWheelをインストールしてください。"
  },
  "no_bootloader_file": {
   "head": "これらのファイルでは新しいiPodを準備できません",
   "text": "初回のインストールには、リリースのこのiPod用ブートローダが必要です。リリースフォルダを選ぶか、最新リリースをインストールしてください。何も変更されていません。"
  },
  "prepare_refused": {
   "head": "iPodを準備できません",
   "text": "ファームウェアの配置が想定と違います。issue用にレポートをコピーしてください。何も変更されていません。"
  },
  "restore_ipod": {
   "head": "このiPodのファームウェアにはRockWheelをインストールできません",
   "text": {
    "mac": "このiPodのファームウェアパーティションは、インストーラが安全に変更できない構成になっているため、何も変更していません。FinderでiPodを復元すると構成し直されます。iPodを選択して「iPodを復元」をクリックしてください。iPodは消去され、ほかのアプリがAppleのソフトウェアに加えた変更もなくなります。そのあとで音楽をもう一度同期してください。それからRockWheelをインストールしてください。",
    "windows": "このiPodのファームウェアパーティションは、インストーラが安全に変更できない構成になっているため、何も変更していません。iTunesまたはApple DevicesでiPodを復元すると構成し直されます。iPodは消去され、ほかのアプリがAppleのソフトウェアに加えた変更もなくなります。そのあとで音楽をもう一度同期してください。それからRockWheelをインストールしてください。",
    "linux": "ファームウェアのパーティションが、インストーラが安全に変更できない構成になっているため、何も変更していません。MacのFinderかPCのiTunesでiPodを復元すると構成し直されます。iPodは消去され、ほかのアプリがAppleソフトウェアに加えた変更もなくなります。あとで音楽を入れ直してください。そのあとRockWheelをインストールしてください。"
   }
  },
  "cut_short": {
   "head": "前回のインストールは途中で中断されました",
   "text": {
    "mac": "そのインストールで変更した内容のコピーがこのコンピュータで壊れているか見つからないため、RockWheelは完了することも元に戻すこともできません。iPodのファームウェアは途中まで変更されているかもしれません。FinderでiPodを復元してから（iPodを選択して「iPodを復元」をクリック。iPodは消去されます）、RockWheelをインストールしてください。",
    "windows": "そのインストールで変更した内容のコピーがこのコンピュータで壊れているか見つからないため、RockWheelは完了することも元に戻すこともできません。iPodのファームウェアは途中まで変更されているかもしれません。iTunesまたはApple DevicesでiPodを復元してから（iPodは消去されます）、RockWheelをインストールしてください。",
    "linux": "そのインストールで変更した内容のこのコンピュータ上のコピーが壊れているか見つからないため、RockWheelは完了も取り消しもできません。iPodのファームウェアが途中まで変更されている可能性があります。MacのFinderかPCのiTunesでiPodを復元してから（消去されます）、RockWheelをインストールしてください。"
   }
  },
  "backup": {
   "head": "RockWheelはバックアップを保存できませんでした",
   "text": "変更する内容のコピーをまずこのコンピュータに保存しますが、それができませんでした。何も変更されていません。"
  },
  "backup_room": {
   "head": "このコンピュータにはバックアップを保存する空きがありません",
   "text": "RockWheelはiPodを変更する前に、変更する内容のコピーをこのコンピュータに保存します。それには{short_mb} MBの空き容量が必要です。空きを作ってから「続ける」を押してください。何も変更されていません。"
  },
  "unmount": {
   "head": "iPodは使用中です",
   "text": "{by, select, none {iPodを開いているウインドウを閉じて「続ける」を押してください。何も変更されていません。} other {{by}がiPodを使用中です。終了してから「続ける」を押してください。何も変更されていません。}}"
  },
  "rolled_back": {
   "head": "iPodを準備できませんでした",
   "text": "書き込んだ内容が同じに読み戻せなかったため、RockWheelはiPodを元の状態に戻しました。接続し直し、「続ける」を押してもう一度お試しください。"
  },
  "restore_failed": {
   "head": "iPodの準備が途中で止まりました",
   "text": "RockWheelは変更した内容をこのコンピュータに保管しています。iPodを接続し直して「続ける」を押すと、まず変更を完了するか元に戻します。その間にiPodが起動しなくても、ディスクモードは使えます。再起動中に中央ボタンとPlayを押し続けてください。"
  },
  "backup_copy": {
   "head": "RockWheelはバックアップを保管できませんでした",
   "text": "iPodのバックアップをアプリのフォルダにコピーできなかったため、レポートに書かれた場所に残っています。issue用にレポートをコピーしてください。"
  },
  "fda_refused": {
   "head": "macOSがまだiPodのディスクを拒否しています",
   "text": "フルディスクアクセスはオンですが、macOSはRockWheelにiPodのディスクを使わせませんでした。issue用にレポートをコピーしてください。何も変更されていません。"
  },
  "prepare_failed": {
   "head": "iPodを準備できませんでした",
   "text": "iPodは何も変更されていません。理由は詳細にあります。「続ける」を押してもう一度試し、繰り返す場合はレポートをコピーしてください。"
  },
  "check_unknown": {
   "head": "iPodのディスクを読み取れませんでした",
   "text": "iPodを接続し直して「続ける」を押してください。何も変更されていません。"
  },
  "check_failed": {
   "head": "iPodを確認できませんでした",
   "text": "iPodを接続し直して「続ける」を押してください。何も変更されていません。"
  },
  "ipod_changed": {
   "head": "iPodが変わりました",
   "text": "最初のiPodだけを接続して、もう一度試してください。"
  },
  "write": {
   "head": "コピーが中断されました",
   "text": "iPodを接続し直して「続ける」を押すと、ここからアップデートを完了します。それまでiPodは以前のバージョンで起動します。"
  },
  "full": {
   "head": "iPodがいっぱいです",
   "text": "空き容量を作って「続ける」を押してください。それまでiPodは以前のバージョンで起動します。"
  },
  "read": {
   "head": "コピーを読み戻せませんでした",
   "text": "iPodを接続し直し、「続ける」を押してもう一度確認してください。"
  },
  "remount": {
   "head": "コピーを確認できませんでした",
   "text": "{by, select, none {iPodを開いているFinderウインドウを閉じて「続ける」を押してください。} other {{by}がiPodを使用中です。終了してから「続ける」を押してください。}}",
   "lost": "確認のためにRockWheelがアンマウントしたあと、iPodのミュージックボリュームが再びマウントされませんでした。iPodを接続し直し、「続ける」を押してコピーをもう一度確認してください。",
   "otherDisk": "iPodのボリュームが、このiPodだとRockWheelが確認できないディスク上に戻ってきたため、そこからは何も読み取っていません。最初のiPodだけを接続して、「続ける」を押してください。",
   "busy": "iPodのボリュームが使用中のままだったため、確認のためにアンマウントできませんでした。macOSは何が使用しているかを示していません。iPodを使用している可能性のあるアプリを終了してから「続ける」を押してください。"
  },
  "mismatch": {
   "head": "コピーが2回とも一致しませんでした",
   "text": "書き直した後も、ファイルが違う内容で読み戻されました。iPodのディスクに問題があるかもしれません。issue用にレポートをコピーしてから、「続ける」を押してもう一度お試しください。"
  },
  "generic": {
   "head": "問題が発生しました",
   "text": "issue用にレポートをコピーしてください。"
  },
  "afterErase": "iPodは消去され、現在はWindowsフォーマットです。Appleのソフトウェアは引き続き起動します。「続ける」をクリックしてRockWheelをインストールしてください。インストール後にiPodをFinderと同期すると、音楽が戻ります。",
  "erasedNote": "iPodはすでに消去され、Windowsフォーマットになっています。RockWheelのインストール後にFinderと同期すると、音楽が戻ります。",
  "nothingChanged": "何も変更されていません。",
  "cancelledHead": "パスワードのダイアログがキャンセルされました",
  "classic_erase_failed": {
   "head": "iPodを消去できませんでした",
   "text": "新しいフォーマットは適用されませんでした。iPodは音楽も含めて元のままです。接続し直して、もう一度試してください。"
  },
  "classic_unfinished": {
   "head": "iPodのWindowsフォーマットへの変更が完了しませんでした",
   "text": "iPodは消去されています。Appleのディスクモードでもう一度接続し、RockWheelを実行してください。iPodをもう一度フォーマットします。Windowsでフォーマットしないでください。"
  },
  "classic_damaged": {
   "head": "iPodのディスクを元に戻せませんでした",
   "text": "iPodは消去されています。FinderかiTunesで復元してください。フォーマットし直され、同期で音楽が戻ります。issue用にレポートをコピーしてください。"
  },
  "classic_not_seen": {
   "head": "コンピュータがiPodの新しいフォーマットを認識していません",
   "text": "iPodは消去され、Windows用にフォーマットされています。取り外し、Appleのディスクモードでもう一度接続してRockWheelを実行してください。そこからインストールします。"
  },
  "remove_failed": {
   "head": "RockWheelを削除できませんでした",
   "text": "何も変更されていません。理由は詳細にあります。"
  },
  "remove_damaged": {
   "head": "iPodのファームウェアパーティションが壊れている可能性があります",
   "text": "書き込んだ内容が同じに読み戻せず、元の内容も戻せませんでした。FinderかiTunesでiPodを復元してください（iPodは消去されます）。同期で音楽が戻ります。issue用にレポートをコピーしてください。"
  },
  "remove_nothing": {
   "head": "このiPodにはRockWheelのブートローダがありません",
   "text": "すでにAppleのソフトウェアを起動します。何も変更されていません。"
  }
 },
 "stopped": {
  "head": "停止しました",
  "text": "アップデートは完了していません。完了するまで、iPodは以前のバージョンで起動します。次回、アプリが完了を提案します。",
  "textEarly": "iPodは何も変更されていません。"
 },
 "copyReport": "レポートをコピー",
 "copied": "コピーしました",
 "continueButton": "続ける",
 "finishButton": "アップデートを完了",
 "back": "戻る",
 "details": "詳細",
 "fda": {
  "head": "RockWheelにiPodのディスクへのアクセスを許可してください",
  "text": "パスワードを入力しても、macOSはRockWheelにiPodのディスクの読み取りや準備を許可しませんでした。一度だけフルディスクアクセスが必要です：",
  "steps": [
   "システム設定 › プライバシーとセキュリティ › フルディスクアクセスを開きます。",
   "RockWheelをオンにします。リストにない場合は＋で追加します。アプリケーションフォルダにあります。",
   "macOSがRockWheelの終了を求めたら、終了させてからもう一度開きます。",
   "「もう一度試す」を押します。"
  ],
  "open": "プライバシーとセキュリティを開く",
  "again": "もう一度試す",
  "note": "RockWheelはこのアクセスをiPodのディスクにだけ使います。後でオフに戻せます。"
 },
 "options": {
  "head": "オプション",
  "games": {
   "title": "追加ゲーム",
   "text": "Rockboxのゲーム8本を「その他 › ゲーム」に。アップデートのたびに最新になります。",
   "always": "{games}は常に入っています。",
   "pendingOn": "追加ゲームはインストールまたはアップデートのときに追加されます。",
   "pendingOff": "追加ゲームはインストールまたはアップデートのときに削除されます。",
   "pendingAdd": "{n, plural, other {{games}はインストールまたはアップデートのときに追加されます。}}",
   "pendingDrop": "{n, plural, other {{games}はインストールまたはアップデートのときに削除されます。}}",
   "noIpod": "選ぶにはiPodを接続してください。",
   "noGames": "最新リリースには、このiPod用の追加ゲームがありません。",
   "names": {
    "2048": "2048",
    "bubbles": "バブル",
    "clix": "Clix",
    "reversi": "リバーシ",
    "rockblox": "Rockblox",
    "sokoban": "倉庫番",
    "spacerocks": "Space Rocks",
    "sudoku": "数独",
    "brickmania": "ブロック崩し",
    "solitaire": "ソリティア",
    "jewels": "ジュエル",
    "minesweeper": "マインスイーパ",
    "blackjack": "ブラックジャック"
   }
  },
  "folders": {
   "title": "プレイリストフォルダ",
   "text": {
    "mac": "FinderはこのiPodにプレイリストフォルダを同期しません。ミュージックから移すと、次の同期の後に表示されます。",
    "windows": "iTunesはこのiPodにプレイリストフォルダを同期しません。iTunesから移すと、次の同期の後に表示されます。"
   },
   "more": {
    "mac": "フォルダを変えたら、もう一度移してください。iPodに送られるのはフォルダの名前と、どのプレイリストが入っているかだけです。",
    "windows": "フォルダを変えたら、もう一度移してください。iPodに送られるのはフォルダの名前と、どのプレイリストが入っているかだけです。"
   },
   "hint": {
    "mac": "RockWheelがミュージックのプレイリストを読んでよいか、macOSが一度だけ確認します。",
    "windows": "AppleのWebサイトのiTunesが必要です。Microsoft Store版は読み取れません。"
   },
   "go": {
    "mac": "ミュージックから移す",
    "windows": "iTunesから移す"
   },
   "reading": {
    "mac": "ミュージックのプレイリストを読んでいます…",
    "windows": "iTunesのプレイリストを読んでいます…"
   },
   "done": "{folders, plural, other {#個のフォルダ（プレイリスト{playlists, plural, other {#個}}）をiPodに移しました。次の同期の後に表示されます。}}",
   "none": {
    "mac": "ミュージックにプレイリストフォルダがないため、何も書き込んでいません。iPodのフォルダはそのままです。ミュージックを開いたばかりなら、ライブラリの読み込みを待ってからもう一度お試しください。",
    "windows": "iTunesにプレイリストフォルダがないため、何も書き込んでいません。iPodのフォルダはそのままです。iTunesを開いたばかりなら、ライブラリの読み込みを待ってからもう一度お試しください。"
   },
   "needsRockWheel": "フォルダはiPod上のRockWheel自身のフォルダに書き込まれるため、先にRockWheelをインストールしてください。",
   "openAutomation": "プライバシーとセキュリティを開く",
   "errors": {
    "not_allowed": {
     "mac": "RockWheelはミュージックの読み取りを許可されていません。システム設定 › プライバシーとセキュリティ › オートメーションで、RockWheelの下のミュージックをオンにしてからもう一度お試しください。何も書き込んでいません。",
     "windows": "iTunesに拒否されました。何も書き込んでいません。"
    },
    "no_answer": {
     "mac": "ミュージックが応答しませんでした。ミュージックを開いて表示されたウインドウを閉じ、もう一度お試しください。何も書き込んでいません。",
     "windows": "iTunesが応答しませんでした。iTunesを開いて表示されたウインドウを閉じ、もう一度お試しください。何も書き込んでいません。"
    },
    "no_itunes": "iTunesに接続できませんでした。AppleのWebサイトからiTunesをインストールし（Microsoft Store版は読み取れません）、一度開いてからもう一度お試しください。何も書き込んでいません。",
    "unreadable": {
     "mac": "ミュージックの応答を読み取れませんでした。何も書き込んでいません。",
     "windows": "iTunesの応答を読み取れませんでした。何も書き込んでいません。"
    },
    "failed": {
     "mac": "ミュージックのプレイリストを読み取れませんでした。何も書き込んでいません。",
     "windows": "iTunesのプレイリストを読み取れませんでした。何も書き込んでいません。"
    },
    "no_rockwheel": "先にRockWheelをインストールしてください。フォルダはiPod上のRockWheel自身のフォルダに書き込まれます。何も書き込んでいません。",
    "no_ipod": "iPodを接続してもう一度お試しください。何も書き込んでいません。",
    "more_than_one": "複数のiPodが接続されています。1台だけにしてもう一度お試しください。何も書き込んでいません。",
    "mac_formatted": "このiPodはまずWindows形式（FAT32）にする必要があります。何も書き込んでいません。",
    "no_volume": "iPodのミュージックボリュームが見つかりません。少し待ってからもう一度お試しください。何も書き込んでいません。",
    "ipod_changed": "プレイリストの読み取り中にiPodが変わりました。もう一度接続してお試しください。何も書き込んでいません。",
    "write": "フォルダをiPodに書き込めませんでした。接続し直して、もう一度移してください。",
    "generic": "問題が発生しました。何も書き込んでいません。"
   }
  },
  "covers": {
   "title": "アートワーク",
   "line": {
    "awaitingSync": "アートワークはまだ同期されていません。iPodを同期してください。",
    "waiting": "{n, plural, other {#点のアートワークがまだ同期されていません。もう一度同期してください。}}",
    "cantShow": "{n, plural, =1 {1点のアートワークをiPodで表示できません。下のボタンをクリックすると、iPodで表示できるコピーを作れます。} other {#点のアートワークをiPodで表示できません。下のボタンをクリックすると、iPodで表示できるコピーを作れます。}}",
    "noArtwork": {
     "mac": "{n, plural, other {#曲にミュージックのアートワークがありません。ミュージックでアートワークを追加してから同期してください。}}",
     "windows": "{n, plural, other {#曲にiTunesのアートワークがありません。iTunesでアートワークを追加してから同期してください。}}",
     "linux": "{n, plural, other {#曲に、同期に使っているアプリのアートワークがありません。そのアプリでアートワークを追加してから同期してください。}}"
    },
    "blurry": "メインメニューで一部のアートワークがぼやけて見えます。iPodで「同期したアートワークを再構築」を選んでから同期してください。",
    "allFine": "すべてのアートワークがiPodにあります。"
   },
   "go": "手動で追加した曲のアートワークを作成",
   "goCount": "{n, plural, other {手動で追加した#曲のアートワークを作成}}",
   "synced": "同期した曲のアートワークはコンピュータから届きます。",
   "allSynced": "このiPodの曲はすべて同期したものです。アートワークはコンピュータから届きます。"
  },
  "extcovers": {
   "hint": "画像は曲そのもの、または曲の横のcover.jpgやfolder.jpgから取られます。",
   "stop": "停止",
   "stopping": "停止しています…",
   "reading": "iPodの曲を読み込んでいます…",
   "readingCount": "iPodの曲を読み込んでいます… {done}/{total}",
   "making": "アートワークを作成しています… {done}/{total}",
   "writing": "アートワークをiPodに書き込んでいます…",
   "done": "{n, plural, other {#個のアートワークをiPodに送りました。}}",
   "leftOut": "{n, plural, other {#個は入りきりませんでした。iPodが作れるものは自分で作ります。}}",
   "clashing": "{n, plural, other {#個の画像はiPodに任せました。ほかの画像と先頭と末尾が同じで、iPodが取り違えるためです。}}",
   "undecodable": "{n, plural, other {#個の画像を読み込めませんでした。}}",
   "eject": "取り出すと、ライブラリの更新後に表示されます。",
   "noPictures": "手動で追加した曲には、曲の中にも横にも画像がありません。",
   "allKnown": "手動で追加したすべての曲のアートワークは、iPodにもうあります。",
   "knownRest": "ほかのアートワークはiPodにもうあります。",
   "unreadable": "これらの曲の画像を読み込めませんでした。何も書き込んでいません。",
   "noRoom": "iPodにアートワークを入れる空きがありません。空きを作ってから、もう一度お試しください。何も書き込んでいません。",
   "stopped": "停止しました。何も書き込んでいません。",
   "needsRockWheel": "アートワークはiPod上のRockWheel自身のフォルダに書き込まれるため、先にRockWheelをインストールしてください。",
   "errors": {
    "older": "先にRockWheelをアップデートしてください。このiPodのバージョンはコンピュータからのアートワークを受け取りません。何も書き込んでいません。",
    "read": "iPodの曲を読み込めませんでした。接続し直して、もう一度お試しください。何も書き込んでいません。",
    "not_allowed": "macOSがRockWheelにiPodの読み込みを許可していません：システム設定 › プライバシーとセキュリティ › ファイルとフォルダ › RockWheel › リムーバブルボリュームで許可してください。何も書き込んでいません。",
    "not_allowed_old": "macOSがRockWheelにiPodの読み込みを許可していません：システム環境設定 › セキュリティとプライバシー › プライバシー › ファイルとフォルダ › RockWheel › リムーバブルボリュームで許可してください。何も書き込んでいません。",
    "write": "アートワークをiPodに書き込めませんでした。接続し直して、もう一度お試しください。"
   }
  },
  "damaged": {
   "title": "破損したファイル",
   "none": "iPodは破損したファイルを見つけていません。",
   "songs": "{n, plural, other {#曲が破損しています。}}",
   "albums": "{n, plural, other {#枚のアルバムのアートワークが破損しています。}}",
   "both": "{songs, plural, other {#曲}}と{albums, plural, other {#枚のアルバムのアートワーク}}が破損しています。",
   "pictures": "{n, plural, other {iPodは#点の画像を読めません。}}",
   "review": "確認…",
   "under": {
    "mac": "RockWheelは、iPodが接続のたびに書くログから破損したファイルを見つけます。一覧はこのMacに残ります。",
    "windows": "RockWheelは、iPodが接続のたびに書くログから破損したファイルを見つけます。一覧はこのPCに残ります。",
    "linux": "RockWheelは、iPodが接続のたびに書くログから破損したファイルを見つけます。一覧はこのコンピュータに残ります。"
   }
  },
  "language": {
   "title": "表示言語",
   "automatic": "自動：{language}"
  }
 },
 "logs": {
  "head": "iPodのログを送信",
  "sub": "RockWheelはiPodのこれらのファイルを、ダウンロードフォルダ内の1つのzipにまとめます。zipはメールかGitHubで、あなた自身が送ります。",
  "what": {
   "health": "エラー、バッテリー、スリープ、プロセッサの速度",
   "crash": "クラッシュとフリーズ",
   "accessory": "iPodと車、ドック、リモコンとのあいだのメッセージ",
   "drive": "ディスクのモデルと機能（シリアル番号は除く）",
   "older": "{name}の以前の記録"
  },
  "tooBig": "1 MBを超えるため除外",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "約{size}",
  "hide": "曲名とパスを除く",
  "named": "{n, plural, =0 {曲、アルバム、ファイルの名前を含む行はありません。} =1 {1行に曲、アルバム、ファイルの名前があります。名前は<song 1>、<album 1>などに置き換わります。} other {#行に曲、アルバム、ファイルの名前があります。名前は<song 1>、<album 1>などに置き換わります。}}",
  "car": "iPodと車のあいだのメッセージに含まれる名前も除きます。",
  "githubHides": "GitHub用には曲名とパスを常に除きます。",
  "note": "何が起きましたか？（任意）",
  "notePublic": "GitHubではメモが公開されます。メモがIssueのタイトルと本文になります。",
  "placeholder": "例：Cover Flowを開いたらiPodがフリーズした。",
  "preview": "送信内容を表示",
  "legend": "強調された語は名前の代わりです。それ以外はiPodが書いたとおりです。",
  "legendRaw": "これはiPodが書いたとおりです。",
  "ways": "メールはRockWheelの作者だけに届きます。GitHubのIssueとそこに添付したログは誰でも読めます。",
  "cancel": "キャンセル",
  "github": "GitHubでIssueを開く",
  "email": "メールを作成",
  "done": "完了",
  "reading": "iPodのログを読んでいます…",
  "busy": "RockWheelがiPodでの作業を終えるまで待ってから、もう一度お試しください。",
  "readFailed": "iPodからログを読めませんでした。接続し直してから、もう一度お試しください。",
  "none": "このiPodにはまだログがありません。",
  "saveFailed": "ダウンロードフォルダにzipを保存できませんでした。",
  "saved": "{hidden, select, yes {{zip}はダウンロードにあります。曲名とパスは除いてあります。} other {{zip}はダウンロードにあります。ログはiPodが書いたとおりです。}}",
  "mail": {
   "head": "メールの準備ができました",
   "composed": {
    "mac": "MailにRockWheelの作者宛ての新規メッセージがあり、zipとメモが入っています。メッセージを確認してから、Mailで「送信」をクリックしてください。",
    "windows": "メールソフトにRockWheelの作者宛ての新規メッセージがあり、zipとメモが入っています。メッセージを確認してから送信してください。"
   },
   "composedNote": "メールソフトにRockWheelの作者宛ての新規メッセージがあり、メモが入っています。メッセージを確認してから送信してください。",
   "ifMissing": "メッセージにzipが入っていない場合は、ダウンロードフォルダからドラッグして入れてください。",
   "dragIn": "ダウンロードフォルダからzipをメッセージにドラッグしてください。",
   "anyAccount": "どのメールアカウントからでも、zipを{address}に送れます。",
   "noApp": "メールソフトが開きませんでした。どのメールアカウントからでも、zipを{address}に送ってください。"
  },
  "issue": {
   "head": "GitHubでIssueを仕上げてください",
   "opened": "ブラウザで新しいIssueが開いています。メモ、iPodのモデル、両方のバージョンはすでに入力されています。",
   "noBrowser": "ブラウザが開きませんでした。{address}でIssueを作成し、本文にzipをドラッグしてください。",
   "steps": [
    "求められたらGitHubにサインインします。",
    "ダウンロードフォルダからIssueの本文にzipをドラッグします。",
    "Createをクリックします。"
   ],
   "publicHead": "Issueは公開されます。",
   "public": "Issueとログは誰でも読めるため、GitHub用には曲名とパスを常に除きます。"
  }
 },
 "report": {
  "head": "iPod上の破損したファイル",
  "sub": "{since, select, none {ファイルを直すと、iPodの次のライブラリのアップデートのあとでこの一覧から消えます。} other {{since}以降にiPodが見つけたものです。ファイルを直すと、iPodの次のライブラリのアップデートのあとでこの一覧から消えます。}}",
  "synced": "同期済み",
  "syncedSongs": "{n, plural, other {同期した#曲}}",
  "how": "{how, select, before {音が出る前に停止} after {再生が始まったあとで停止} other {タグを読めませんでした}}",
  "now": "{now, select, gone {その後削除済み} other {その後置き換え済み}}",
  "picture": "{p, select, folder {フォルダの画像} other {曲の中の画像}}",
  "frozeFile": "{size}の{format}ファイル",
  "songs": "{n, plural, other {#曲}}",
  "songsNamed": "{n, plural, other {名前が出た#曲}}",
  "allOf": "{n, plural, =1 {フォルダ内の唯一の曲} other {フォルダ内の全#曲}}",
  "ofIts": "フォルダ内の{total, plural, other {#曲}}のうち{n}曲",
  "more": {
   "songs": "{n, plural, other {さらに#曲を表示}}",
   "files": "{n, plural, other {さらに#個のファイルを表示}}",
   "albums": "{n, plural, other {さらに#枚のアルバムを表示}}",
   "pictures": "{n, plural, other {さらに#点の画像を表示}}"
  },
  "named": {
   "plays": "{n, plural, other {iPodが一度に名前を出すのは数曲だけなので、ほかに#回の失敗した再生には名前がありません。}}",
   "albums": "{total, plural, =1 {iPodは#枚のアルバムのうち{n}枚の名前を出しました。1回の再構築で直ります。} other {iPodは#枚のアルバムのうち最初の{n}枚の名前を出しました。1回の再構築ですべて直ります。}}",
   "some": "{total, plural, other {iPodは#個のうち{n}個の名前を出しました。一度に名前を出すのは少しだけです。これらを直してiPodを取り出してください。ライブラリのアップデートのあとでもう一度接続すると、次のものが表示されます。}}",
   "list": "{total, plural, other {iPodの一覧には#個のうち{n}個の名前があります。これらを直すと、次のライブラリのアップデートで残りが一覧に出ます。}}"
  },
  "groups": {
   "left_out": {
    "title": "ライブラリから外された曲",
    "text": "{n, plural, =1 {iPodはこの曲のタグを読めないため、ミュージックに表示しません。この曲は同期せずにiPodにコピーされました。} other {iPodはこれらの曲のタグを読めないため、ミュージックに表示しません。これらは同期せずにiPodにコピーされました。}}",
    "advice": "正常なコピーに置き換えるか、ファイルを削除してください。iPodは次のライブラリのアップデートでもう一度読みます。"
   },
   "not_played": {
    "title": "再生されなかった曲",
    "text": "{n, plural, =1 {ファイルのエラーのため、iPodはこの曲を再生できませんでした。} other {ファイルのエラーのため、iPodはこれらの曲を再生できませんでした。}}",
    "advice": {
     "mac": "{has, select, synced {このMacのミュージックで曲を再生してください。そこでも再生されなければ曲そのものが破損しているので、ミュージックで置き換えて同期してください。再生されるなら、iPodのログを送ってください。} sideloaded {正常なコピーに置き換えるか、ファイルを削除してください。} other {このMacのミュージックで同期した曲を再生してください。そこでも再生されなければ曲そのものが破損しているので、ミュージックで置き換えて同期してください。再生されるなら、iPodのログを送ってください。手動で追加したファイルは、正常なコピーに置き換えるか削除してください。}}",
     "windows": "{has, select, synced {このPCのiTunesで曲を再生してください。そこでも再生されなければ曲そのものが破損しているので、iTunesで置き換えて同期してください。再生されるなら、iPodのログを送ってください。} sideloaded {正常なコピーに置き換えるか、ファイルを削除してください。} other {このPCのiTunesで同期した曲を再生してください。そこでも再生されなければ曲そのものが破損しているので、iTunesで置き換えて同期してください。再生されるなら、iPodのログを送ってください。手動で追加したファイルは、正常なコピーに置き換えるか削除してください。}}",
     "linux": "{has, select, synced {同期に使っているアプリで曲を再生してください。そこでも再生されなければ曲そのものが破損しているので、そこで置き換えて同期してください。再生されるなら、iPodのログを送ってください。} sideloaded {正常なコピーに置き換えるか、ファイルを削除してください。} other {同期に使っているアプリで同期した曲を再生してください。そこでも再生されなければ曲そのものが破損しているので、そこで置き換えて同期してください。再生されるなら、iPodのログを送ってください。手動で追加したファイルは、正常なコピーに置き換えるか削除してください。}}"
    }
   },
   "froze": {
    "title": "iPodがフリーズしたファイル",
    "text": "{n, plural, =1 {iPodはこのファイルのタグを読んでいる途中でフリーズまたは再起動しました。今はファイルが変わるまで、ライブラリから外しています。} other {iPodはこれらのファイルのタグを読んでいる途中でフリーズまたは再起動しました。今はファイルが変わるまで、ライブラリから外しています。}}",
    "advice": "正常なコピーに置き換えるか、ファイルを削除してください。"
   },
   "noise": {
    "title": "同期したアートワークが破損しているアルバム",
    "text": "{n, plural, =1 {このアルバム用にiPodに同期したアートワークの一部が破損しています。iPodはほかに正常なコピーがあればそれを表示し、なければアートワークを表示しません。} other {これらのアルバム用にiPodに同期したアートワークの一部が破損しています。iPodはほかに正常なコピーがあればそれを表示し、なければアートワークを表示しません。}}",
    "advice": "iPodで「同期したアートワークを再構築」を選んでから、同期してください。その同期ではすべてのアートワークをもう一度コピーするので、時間がかかることがあります。"
   },
   "cant_show": {
    "title": "iPodで表示できないアートワーク",
    "text": "{n, plural, =1 {手動で追加したこの曲の画像はPNGかプログレッシブJPEGで、iPodはそれらを表示できません。} other {手動で追加したこれらの曲の画像はPNGかプログレッシブJPEGで、iPodはそれらを表示できません。}}",
    "advice": "RockWheelは、iPodで表示できるコピーを作れます。"
   },
   "pictures": {
    "title": "iPodが読めない画像",
    "text": "{n, plural, =1 {手動で追加した曲のこの画像は、破損しているか、iPodが読めない形式です。} other {手動で追加した曲のこれらの画像は、破損しているか、iPodが読めない形式です。}}",
    "advice": "画像編集アプリで画像を開き、JPEGとして保存し直してください。"
   }
  },
  "unplugged": "{n, plural, =1 {コンピュータが書き込んだあと、iPodが「取り出し」なしで1回抜かれました。書き込み中のファイルが破損することがあるので、抜く前に取り出してください。} other {コンピュータが書き込んだあと、iPodが「取り出し」なしで#回抜かれました。書き込み中のファイルが破損することがあるので、抜く前に取り出してください。}}",
  "limits": "この一覧にあるのはiPodが気づいたものだけです。MP3は破損した部分を過ぎても再生が続き、ほかの破損した曲はiPodが再生したときにだけ見つかります。"
 },
 "lastfm": {
  "send": "再生した曲をLast.fmに送信",
  "text": {
   "mac": "RockWheelを入れたiPodを接続すると、iPodで再生した曲がLast.fmアカウントに送られます。オンのあいだは、RockWheelがメニューバーにアイコンを表示します。",
   "windows": "RockWheelを入れたiPodを接続すると、iPodで再生した曲がLast.fmアカウントに送られます。オンのあいだは、RockWheelが通知領域にアイコンを表示します。"
  },
  "signingIn": "ブラウザのLast.fmのページでRockWheelを許可してから、ここに戻ってください。",
  "openPage": "ページをもう一度開く",
  "cancel": "キャンセル",
  "signInFailed": "サインインできませんでした：{error}",
  "failed": "送信できませんでした：{error}",
  "loginFailed": "ログイン時の起動を変更できませんでした：{error}",
  "moveFirst": "先にRockWheelを「アプリケーション」フォルダに移動してください：Last.fmヘルパーはログイン時にRockWheelのある場所から起動します。",
  "move": "「アプリケーション」に移動",
  "moveFailed": "RockWheelを移動できませんでした：{error}",
  "moveDenied": "macOSにより、RockWheelは「アプリケーション」フォルダのコピーを変更できませんでした。RockWheelを自分でそこにドラッグするか、システム設定 › プライバシーとセキュリティ › App管理で許可してから、もう一度お試しください。",
  "moveNotYours": "「アプリケーション」フォルダのRockWheelのコピーは別のユーザーかmacOSのものなので、このコピーでは置き換えられません。RockWheelを自分でそこにドラッグしてください。Finderがパスワードを尋ねます。",
  "logKept": "iPodのログを空にできなかったため、次回また再生を確認します。二重に送信されることはありません。",
  "signedIn": "{name}としてサインイン中",
  "signOut": "Last.fmからサインアウト",
  "atLogin": "ログイン時に起動",
  "notify": "送信のたびに知らせる",
  "notifyOff": "RockWheel Last.fmの通知はシステム設定でオフになっています",
  "notifyOffOld": "RockWheel Last.fmの通知はシステム環境設定でオフになっています",
  "notifyOpen": "通知設定を開く",
  "notifyOpenOld": "通知環境設定を開く",
  "stopped": "送信は停止中です：ここで開始するか、もう一度ログインするまで何も送信されません。",
  "start": "開始",
  "signInAgain": "もう一度サインイン",
  "waitingPlays": "{n, plural, other {#件の再生が次の送信を待っています。}}",
  "tooOld": "{n, plural, other {#件の再生は2週間より古く、Last.fmは受け付けません。}}",
  "ahead": "{n, plural, other {#件の再生の日時が、このコンピュータの時計より1日以上先になっています：iPodの時計が狂っていたようです。}}",
  "review": "確認…",
  "aheadSheet": {
   "head": "未来の日時の再生",
   "text": "このコンピュータの時計は{now}（{zone}）です。iPodはこれらの再生を1日以上先の日時で記録したため、Last.fmは受け付けません：iPodのログで待っています。",
   "logged": "記録日時",
   "song": "曲",
   "setAside": "別にしておく",
   "keep": "待たせておく",
   "note": "別にしておいた再生は送信されず、コピーがこのコンピュータに残ります。そのあと、iPodの時計を合わせてください。",
   "needsIpod": "別にしておくには、iPodを接続してください。"
  },
  "agent": {
   "waiting": "iPodを待っています",
   "sending": "Last.fmに再生を送信中…",
   "sent": "{n, plural, other {{when}に#件を送信}}",
   "nothing": "{when}：新しく送るものはありません",
   "allSent": "新しい再生はありません：すべて送信済みです（{when}に確認）",
   "when": "{day, select, today {今日{time}} yesterday {昨日{time}} other {{date} {time}}}",
   "notSignedIn": "RockWheelでLast.fmにサインインしてください",
   "signInAgain": "Last.fmが再サインインを求めています",
   "network": "Last.fmにつながりません：あとでもう一度試します",
   "dailyLimit": "Last.fmの1日の上限に達しました：残りは明日送ります",
   "noApi": "このビルドはLast.fmに送信できません",
   "failed": "送信できませんでした：RockWheelを確認してください",
   "sendNow": "今すぐ送信",
   "open": "RockWheelを開く…",
   "atLogin": "ログイン時に起動",
   "quit": "終了",
   "notifySent": "{n, plural, other {Last.fmに#件の再生を送信しました}}",
   "notifySignIn": "Last.fmが再サインインを求めています：RockWheelを開いてください",
   "notifyAllSent": "新しい再生はありません：すべてLast.fmに送信済みです",
   "busy": "RockWheelがiPodを使用中です：1分後にもう一度お試しください",
   "noIpod": "RockWheelのiPodが接続されていません",
   "unreadable": "iPodのログを読み取れませんでした：少ししてからもう一度お試しください",
   "notAllowed": "macOSがRockWheel Last.fmにiPodの読み込みを許可していません：システム設定 › プライバシーとセキュリティ › ファイルとフォルダ › RockWheel Last.fm › リムーバブルボリュームで許可してください",
   "notAllowedOld": "macOSがRockWheel Last.fmにiPodの読み込みを許可していません：システム環境設定 › セキュリティとプライバシー › プライバシー › ファイルとフォルダ › RockWheel Last.fm › リムーバブルボリュームで許可してください"
  }
 },
 "listenbrainz": {
  "send": "再生した曲をListenBrainzに送信",
  "text": {
   "mac": "RockWheelを入れたiPodを接続すると、iPodで再生した曲がListenBrainzアカウントに送られます。オンのあいだは、RockWheelがメニューバーにアイコンを表示します。",
   "windows": "RockWheelを入れたiPodを接続すると、iPodで再生した曲がListenBrainzアカウントに送られます。オンのあいだは、RockWheelが通知領域にアイコンを表示します。",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "確認中…",
  "cancel": "キャンセル",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "サインインできませんでした：{error}",
  "failed": "送信できませんでした：{error}",
  "signedIn": "{name}としてサインイン中",
  "signedInAt": "{name}としてサインイン中 ({by})",
  "signOut": "ListenBrainzからサインアウト",
  "sendNow": "今すぐ送信",
  "sending": "ListenBrainzに再生を送信中…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheelアプリ {version} が出ました",
  "button": "アップデート",
  "downloading": "アップデートをダウンロード中… {pct}%",
  "installing": "アップデートをインストール中…",
  "failed": "アップデートはインストールされませんでした。RockWheelは元のままです。",
  "busy": "実行中の作業が終わってから「アップデート」を押してください。",
  "moveFirst": "先にRockWheelを「アプリケーション」フォルダに移動してください：今の場所からは自分をアップデートできません。"
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "アプリのバージョン {version}",
  "line": "{version}・{system}",
  "licence": "フリーソフトウェアです。GNU General Public Licenseのバージョン3またはそれ以降の条件で共有・変更できます。ソースコードはGPLバージョン2またはそれ以降で提供されています。アプリはApache License 2.0のTauriのウインドウライブラリで作られているため、アプリ全体はバージョン3またはそれ以降の条件になります。",
  "network": "開くと、GitHubにRockWheelの最新リリースとこのアプリの最新バージョンを問い合わせます。ダウンロードするのはそのリリースのファイルだけで、「アップデート」を選んだときにはアプリの新しいバージョンもダウンロードします。RockWheel自体が、あなた、このコンピュータ、iPodについての情報を送信することはありません。「ログを送信」を選ぶと、iPodのログをzipとしてダウンロードに保存し、メールかGitHubのIssueを開きます。そこにはメモ、iPodのモデル、iPodのRockWheelとこのアプリのバージョン、このコンピュータのOSが入ります。送るのはあなた自身です。「再生した曲をLast.fmに送信」がオンのときは、iPodで再生した曲がLast.fmアカウントに送られます。",
  "close": "閉じる"
 },
 "system": {
  "prompt_check": "RockWheelが、iPodが起動するファームウェアを調べるためにiPodのディスクを読もうとしています。",
  "prompt_install": "RockWheelが、iPodのディスクを確認し、RockWheelを起動できるよう準備しようとしています。",
  "prompt_prepare": "RockWheelが、RockWheelを起動できるようiPodのディスクを準備しようとしています。",
  "prompt_convert": "RockWheelがiPodのディスクを消去し、Windows用にフォーマットして、RockWheelを起動できるよう準備しようとしています。",
  "prompt_admin_read": "RockWheelがiPodのディスクを直接読もうとしています。",
  "prompt_admin_prepare": "RockWheelが、RockWheelを起動できるようiPodのディスクを準備しようとしています。",
  "prompt_admin_convert": "RockWheelがiPodのディスクを消去し、Windows用にフォーマットしようとしています。",
  "picker_title": "RockWheelのリリースフォルダか、rockbox.zipのあるビルドフォルダを選んでください",
  "aside_title": ".rockboxフォルダの名前を変更しますか？",
  "aside_text": "このiPodの.rockboxフォルダはRockWheelのものではありません。名前を.rockbox-old-と今日の日付に変更し、iPodに残します。その設定とデータベースはRockWheelに引き継がれません。",
  "aside_rename": "名前を変更してインストール",
  "aside_cancel": "キャンセル",
  "plist_apple_events": "RockWheelは、iPodに表示するため、ミュージックのプレイリストフォルダを読み取ります。",
  "plist_removable_volumes": "RockWheelは、iPodに入っているファームウェアのバージョンを読み取ります。",
  "menu_about": "RockWheelについて",
  "menu_services": "サービス",
  "menu_hide": "RockWheelを隠す",
  "menu_hide_others": "ほかを隠す",
  "menu_show_all": "すべてを表示",
  "menu_quit": "RockWheelを終了",
  "menu_file": "ファイル",
  "menu_close_window": "ウインドウを閉じる",
  "menu_edit": "編集",
  "menu_undo": "取り消す",
  "menu_redo": "やり直す",
  "menu_cut": "カット",
  "menu_copy": "コピー",
  "menu_paste": "ペースト",
  "menu_select_all": "すべてを選択",
  "menu_view": "表示",
  "menu_fullscreen": "フルスクリーンにする",
  "menu_window": "ウインドウ",
  "menu_minimize": "しまう",
  "menu_zoom": "拡大/縮小",
  "menu_help": "ヘルプ",
  "menu_send_logs": "iPodのログを送信…",
  "prompt_remove": "RockWheelがiPodのディスクからブートローダを削除しようとしています。"
 },
 "eject": {
  "button": "iPodを取り出す",
  "label": "iPodを取り出す",
  "ejecting": {
   "mac": "取り出し中…",
   "windows": "安全に取り外し中…"
  },
  "head": {
   "mac": "iPodは取り出されました",
   "windows": "iPodは安全に取り外せます"
  },
  "text": "もう外して構いません。RockWheelは起動時、進行状況バーが表示されている間にライブラリを更新します。",
  "textPlain": "もう外して構いません。",
  "busy": {
   "mac": "{pid, select, none {{by}がiPodを使用中のため、取り出せませんでした。終了するか、少し待ってからもう一度お試しください。} other {{by} (PID {pid})がiPodを使用中のため、取り出せませんでした。終了するか、少し待ってからもう一度お試しください。}}",
   "windows": "{pid, select, none {{by}がiPodを使用中のため、安全に取り外せませんでした。終了するか、少し待ってからもう一度お試しください。} other {{by} (PID {pid})がiPodを使用中のため、安全に取り外せませんでした。終了するか、少し待ってからもう一度お試しください。}}"
  },
  "busyUnknown": {
   "mac": "何かがiPodを使用中のため、取り出せませんでした。iPodを開いているウインドウを閉じ、少し待ってからもう一度お試しください。",
   "windows": "何かがiPodを使用中のため、安全に取り外せませんでした。iPodを開いているウインドウを閉じ、少し待ってからもう一度お試しください。"
  },
  "failed": {
   "mac": "iPodを取り出せませんでした: {error}",
   "windows": "iPodを安全に取り外せませんでした: {error}"
  }
 },
 "digitGroup": "1,234 12,345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheelにはWindowsフォーマット（FAT32）が必要です。変更するとiPodのすべてが消去されます。RockWheelのインストール後、iTunesと同期すれば音楽が戻ります。",
  "linux": "RockWheelにはWindowsフォーマット（FAT32）が必要です。変更するとiPodのすべてが消去されます。RockWheelのインストール後、MacのFinderかPCのiTunesと同期すれば音楽が戻ります。"
 },
 "misplacedHead": "このiPodの音楽ボリュームが、iPod classicに必要な位置にありません",
 "misplacedText": "RockWheelは、Appleがボリュームを置く位置からしか起動しません。そこにフォーマットし直すと、iPodのすべてが消去されます。",
 "diskModeHead": "まずiPodをAppleのディスクモードで起動してください",
 "diskModeText": "iPodの電源を切ります（Playを押し続ける）。電源を入れ、すぐに中央ボタンとPlayをディスクモードの画面が出るまで押し続けます。それから接続してください。",
 "unfinishedHead": "iPodのWindowsフォーマットへの変更が完了しませんでした",
 "unfinishedText": "RockWheelでもう一度実行できます（iPodは消去されます）。Windowsでフォーマットしないでください。",
 "versionAsk": {
  "head": "このiPodのAppleソフトウェアをRockWheelが読み取れませんでした",
  "text": "iPodで「設定 › 情報」を開いてください。「バージョン」の行が{needs}である必要があります。",
  "yes": "{needs}と表示されている"
 },
 "bootloaderReplace": "RockWheelのブートローダはRockboxのものに置き換わります。静かに起動し、HoldでAppleのソフトウェアが起動します。",
 "bootloaderReplaceLater": "Rockboxのブートローダは、iPodにある場合、ファイルのコピー後に「ブートローダを再インストール…」を選ぶまでそのまま残ります。RockWheelのブートローダは静かに起動し、HoldでAppleのソフトウェアが起動します。",
 "reinstall": {
  "button": "ブートローダを再インストール…"
 },
 "remove": {
  "button": "RockWheelを削除…",
  "head": "このiPodからRockWheelを削除しますか？",
  "text": {
   "mac": "iPodは再びAppleのソフトウェアを起動します。音楽は残ります。RockWheelのフォルダも残ります。必要ならFinderで削除してください。",
   "windows": "iPodは再びAppleのソフトウェアを起動します。音楽は残ります。RockWheelのフォルダも残ります。必要ならエクスプローラーで削除してください。",
   "linux": "iPodは再びAppleのソフトウェアを起動します。音楽は残ります。RockWheelのフォルダも残ります。必要ならファイルマネージャで削除してください。"
  },
  "go": "削除",
  "done": "RockWheelを削除しました",
  "doneText": "これからiPodはAppleのソフトウェアを起動します。音楽はそのまま入っています。"
 },
 "dfu": {
  "head": "iPodをアップデートモードにしてください",
  "why": "RockWheelのブートローダは、Appleのソフトウェアと並んでiPod自身のメモリに入ります。",
  "whyRemove": "RockWheelのブートローダをiPod自身のメモリから取り除き、Appleのソフトウェアが以前のように起動します。",
  "steps": [
   "iPodは接続したままにしてください。",
   "Holdスイッチをオンにして、オフに戻します。",
   "Menuと中央ボタンを押し続けます。約6秒でiPodが再起動します。",
   "画面が黒いままになるまで、さらに約8秒押し続けます。それから離してください。"
  ],
  "waiting": "アップデートモードのiPodを待っています…",
  "release": "ボタンを離してください。",
  "sending": "RockWheelのブートローダを送信中",
  "sendingRemove": "RockWheelのブートローダを取り除いています",
  "listen": "短く高いビープ音のあと、低い音と高い音のビープ音が2回鳴り、iPodが再起動します。",
  "restarting": "iPodが再起動しています",
  "done": "RockWheelのブートローダをインストールしました",
  "linuxAsk": "このコンピュータを再起動するまでRockWheelがiPodのアップデートモードを使えるよう、システムがパスワードを1回尋ねます。",
  "refused": "iPodはブートローダを受け取らず、以前のように起動します。低い音は1回でしたか、2回でしたか？",
  "oneTone": "1回",
  "twoTones": "2回",
  "refusedOne": "何も変更されていません。iPodが再起動するまでMenuと中央ボタンを押し続けてから、もう一度試してください。",
  "refusedTwo": "iPodのメモリに入る空きがありません。ログを送ってください。何も変更されていません。",
  "outcomes": {
   "taken_over": {
    "mac": "MacがiPodを先に使いました。iPodがアップデートモードに入ると間もなくmacOSがAppleの復元ソフトウェアを読み込み、RockWheelはそのiPodを使えなくなります。何も変更されていません。iPodが再起動するまでMenuと中央ボタンを押し続けてから、もう一度試してください。",
    "windows": "PCがiPodを先に使いました。iPodがアップデートモードに入ると間もなくWindowsがAppleの復元ソフトウェアを読み込み、RockWheelはそのiPodを使えなくなります。何も変更されていません。iPodが再起動するまでMenuと中央ボタンを押し続けてから、もう一度試してください。"
   },
   "not_sent": "ブートローダがiPodに届きませんでした。何も変更されていません。iPodが再起動するまでMenuと中央ボタンを押し続けてから、もう一度試してください。",
   "damaged": "iPodの起動用メモリが壊れている可能性があります。FinderかiTunesで復元してください（iPodは消去されます）。音楽は同期で戻ります。",
   "no_return": "iPodが戻ってきません。画面にRockWheelが表示されていれば、ブートローダはインストールされています。iPodで「同期」を選ぶか、「設定 › 接続 › USB」を「同期」にしてください。",
   "no_device": "iPodがアップデートモードで見つかりませんでした。手順をもう一度試してください。",
   "driver_missing": "WindowsにiPodのアップデートモード用のドライバがありません。AppleのWebサイトからiTunesをインストールして、もう一度試してください。",
   "permission": "RockWheelはiPodのアップデートモードの使用を許可されませんでした。",
   "several_devices": "アップデートモードのデバイスが複数あります。このiPodだけを接続したままにして、もう一度試してください。",
   "other_ipod": "別のiPodが接続されていたため、何も送信されませんでした。このiPodだけを接続したままにして、もう一度試してください。",
   "wrong_image": "これらのファイルのブートローダは、このRockWheelが送るものではありません。何も変更されていません。"
  }
 }
});
