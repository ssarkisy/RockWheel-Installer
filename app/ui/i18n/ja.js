// RockWheel's window in ja: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("ja", {
 "checkButton": "iPodを確認",
 "checking": "確認中…",
 "fromFolder": "フォルダからインストール…",
 "footChecks": "開くたびに新しいバージョンを確認します",
 "about": "情報",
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
  "steps": [
   "先にFinderと同期してください。前回の同期以降の再生回数と評価は、そうしないとMacに届きません。",
   "RockWheelのインストール後にもう一度同期してください。音楽はMacから戻ります。iPodにしかない写真やファイルは戻りません。"
  ],
  "stays": "{model, select, photo {iPod photoにはAppleのソフトウェアがRockWheelと並んで残ります。} other {iPod VideoにはAppleのソフトウェアがRockWheelと並んで残ります。}}",
  "label": "確認のためERASEと入力",
  "note": "何かを消去する前にmacOSがパスワードを尋ねます。RockWheelが完了を伝えるまでiPodを接続したままにしてください。",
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
 "offers": {
  "install": "RockWheel {to}をインストールできます。音楽はiPodに残り、純正ファームウェアも残ります。",
  "rockbox": "Rockboxです。その設定は.rockbox-oldというフォルダに保管されます。",
  "update": "アップデート {from} → {to} があります。設定、ライブラリ、再生回数はそのまま残ります。",
  "up_to_date": "最新です：{version}が最新リリースです。",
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
  "erase": "消去してRockWheelをインストール…"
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
  "helper": "ヘルパー"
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
   "doneNote": "{model, select, photo {iPod photo、アップデートの準備ができています} other {iPod Video、アップデートの準備ができています}}",
   "doneNoteFirst": "{model, select, photo {iPod photo、RockWheelの準備ができています} other {iPod Video、RockWheelの準備ができています}}"
  },
  "erase": {
   "now": "iPodを消去してWindows用にフォーマットしています",
   "nowNote": "iPodを取り外さないでください",
   "done": "消去してWindows用にフォーマットしました",
   "checked": "{model, select, photo {iPod photo、Mac用フォーマット} other {iPod Video、Mac用フォーマット}}"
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
  "firstNote": "{model, select, photo {代わりに純正ファームウェアを起動するには、起動中にHoldスイッチをオンにしてください。} other {代わりに純正ファームウェアを起動するには（ビデオを見るときなど）、起動中にHoldスイッチをオンにしてください。}}",
  "rewritten": "{n, plural, other {#個のファイルを2回書き込みました：最初のコピーが同じに読み戻せなかったためです。}}",
  "gamesMissing": "これらのファイルには追加ゲームがないため、ゲームはそのままです。",
  "button": "完了"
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
   "text": "新しいフォーマットが書き込まれなかったため、RockWheelは元に戻しました。iPodは以前のまま、Mac用フォーマットで音楽もそのままです。接続し直して、もう一度試してください。"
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
   "text": "ディスクの構成がRockWheelの想定と異なるため、何も消去していません。issue用にレポートをコピーしてください。"
  },
  "not_supported": {
   "head": "このiPodはサポートされていません",
   "text": "RockWheelはiPod Video（第5世代、第5.5世代）とiPod photoで動作します。 何も変更されていません。"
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
   }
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
   "text": "最初のiPodだけを接続して「続ける」を押してください。"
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
   "text": "{by, select, none {iPodを開いているFinderウインドウを閉じて「続ける」を押してください。} other {{by}がiPodを使用中です。終了してから「続ける」を押してください。}}"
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
  "cancelledHead": "パスワードのダイアログがキャンセルされました"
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
   "pendingOn": "追加ゲームはインストールまたはアップデートのときに追加されます。",
   "pendingOff": "追加ゲームはインストールまたはアップデートのときに削除されます。",
   "noIpod": "選ぶにはiPodを接続してください。",
   "noGames": "最新リリースには、このiPod用の追加ゲームがありません。"
  },
  "folders": {
   "title": "プレイリストフォルダ",
   "text": {
    "mac": "FinderはこのiPodにプレイリストフォルダを同期しません。ミュージックから移すと、次の同期の後に表示されます。",
    "windows": "iTunesはこのiPodにプレイリストフォルダを同期しません。iTunesから移すと、次の同期の後に表示されます。"
   },
   "more": {
    "mac": "フォルダを変えたら、もう一度移してください。iPodに送られるのはフォルダの名前と、どのプレイリストが入っているかだけで、このMacから外には何も出ません。",
    "windows": "フォルダを変えたら、もう一度移してください。iPodに送られるのはフォルダの名前と、どのプレイリストが入っているかだけで、このPCから外には何も出ません。"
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
   "needsRockWheel": "先にRockWheelをインストールしてください。フォルダはiPod上のRockWheel自身のフォルダに書き込まれます。",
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
    "cantShow": "{n, plural, other {#点のアートワークをiPodで表示できません。「アートワークを作成」で直せます。}}",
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
   "needsRockWheel": "先にRockWheelをインストールしてください。アートワークはiPod上のRockWheel自身のフォルダに書き込まれます。",
   "errors": {
    "older": "先にRockWheelをアップデートしてください。このiPodのバージョンはコンピュータからのアートワークを受け取りません。何も書き込んでいません。",
    "read": "iPodの曲を読み込めませんでした。接続し直して、もう一度お試しください。何も書き込んでいません。",
    "not_allowed": "macOSがRockWheelにiPodの読み込みを許可していません：システム設定 › プライバシーとセキュリティ › ファイルとフォルダ › RockWheel › リムーバブルボリュームで許可してください。何も書き込んでいません。",
    "not_allowed_old": "macOSがRockWheelにiPodの読み込みを許可していません：システム環境設定 › セキュリティとプライバシー › プライバシー › ファイルとフォルダ › RockWheel › リムーバブルボリュームで許可してください。何も書き込んでいません。",
    "write": "アートワークをiPodに書き込めませんでした。接続し直して、もう一度お試しください。"
   }
  },
  "language": {
   "title": "表示言語",
   "automatic": "自動：{language}"
  }
 },
 "lastfm": {
  "send": "再生した曲をLast.fmに送信",
  "text": {
   "mac": "RockWheelを入れたiPodを接続すると、iPodで再生した曲がLast.fmアカウントに送られます。オンのあいだは、メニューバーのアイコンで分かります。",
   "windows": "RockWheelを入れたiPodを接続すると、iPodで再生した曲がLast.fmアカウントに送られます。オンのあいだは、通知領域のアイコンで分かります。"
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
  "network": "開くと、GitHubにRockWheelの最新リリースとこのアプリの最新バージョンを問い合わせます。ダウンロードするのはそのリリースのファイルだけで、「アップデート」を選んだときにはアプリの新しいバージョンもダウンロードします。あなた、このコンピュータ、iPodについての情報は何も送信されません。「再生した曲をLast.fmに送信」がオンのときは、iPodで再生した曲がLast.fmアカウントに送られます。",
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
  "menu_help": "ヘルプ"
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
 "digitGroup": "1,234 12,345"
});
