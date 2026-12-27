// RockWheel's window in ko: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("ko", {
 "checkButton": "iPod 확인",
 "checking": "확인 중…",
 "fromFolder": "폴더에서 설치…",
 "footChecks": "열 때 새 버전을 확인합니다",
 "about": "정보",
 "sendLogs": "로그 보내기…",
 "showIn": {
  "mac": "Finder에서 보기",
  "windows": "파일 탐색기에서 보기",
  "linux": "폴더에서 보기"
 },
 "download": "{mb}MB 다운로드",
 "searching": "iPod을 찾는 중…",
 "connectHead": "iPod을 연결하세요",
 "connectText": {
  "mac": "케이블로 연결하세요. 기본 펌웨어에서는 Finder에 나타나야 합니다. 나타나지 않으면 먼저 Finder에서 디스크로 사용을 켜세요.",
  "windows": "케이블로 연결하세요. 기본 펌웨어에서는 파일 탐색기에 나타나야 합니다. 나타나지 않으면 먼저 iTunes에서 이 iPod의 ‘디스크 사용 활성화’를 켜세요.",
  "linux": "케이블로 연결하세요. 기본 펌웨어라면 파일 관리자에 나타나야 합니다. 나타나지 않으면 먼저 Mac의 Finder나 PC의 iTunes에서 디스크로 사용을 켜세요."
 },
 "moreHead": "iPod이 두 대 이상 연결되어 있습니다",
 "moreText": "{n, plural, other {iPod #대가 연결되어 있습니다. 설치할 iPod만 연결해 두세요.}}",
 "macHead": {
  "mac": "이 iPod은 Mac용으로 포맷되어 있습니다",
  "windows": "이 iPod은 Windows용으로 포맷되어 있지 않습니다"
 },
 "macText": {
  "mac": "RockWheel에는 Windows 포맷(FAT32)이 필요합니다. 포맷을 바꾸면 iPod의 모든 내용이 지워지며, RockWheel이 설치된 후 Finder와 동기화하면 음악이 돌아옵니다.",
  "windows": "RockWheel에는 Windows 포맷(FAT32)이 필요합니다. 이 PC의 iTunes에서 iPod을 복원하세요. 그러면 FAT32로 포맷되고 지워집니다. 먼저 동기화한 다음 RockWheel을 설치하세요.",
  "linux": "RockWheel에는 Windows 포맷(FAT32)이 필요하지만, Linux에서는 이 앱이 아직 포맷을 바꿀 수 없습니다. Windows PC의 iTunes에서 iPod을 복원하거나(FAT32로 포맷되고 지워집니다) Mac의 RockWheel로 바꾸세요. 그런 다음 RockWheel을 설치하세요."
 },
 "eraseHint": "다음 화면에서 ERASE를 입력하기 전에는 아무것도 지워지지 않습니다.",
 "erase": {
  "head": "RockWheel을 위해 이 iPod을 지우시겠습니까?",
  "text": "{name, select, none {iPod을 Windows 포맷(FAT32)으로 바꾸면 음악, 사진, 팟캐스트, 저장해 둔 모든 파일이 지워집니다.} other {‘{name}’을(를) Windows 포맷(FAT32)으로 바꾸면 음악, 사진, 팟캐스트, 저장해 둔 모든 파일이 지워집니다.}}",
  "steps": {
   "mac": [
    "먼저 Finder와 동기화하세요. 그래야 마지막 동기화 이후의 재생 횟수와 등급이 Mac에 전달됩니다.",
    "RockWheel이 설치되면 다시 동기화하세요. 음악은 Mac에서 돌아옵니다. iPod에만 있는 사진과 파일은 돌아오지 않습니다."
   ],
   "windows": [
    "먼저 iTunes와 동기화하세요. 마지막 동기화 이후의 재생 횟수와 등급은 이렇게 해야만 PC에 전달됩니다.",
    "RockWheel이 설치되면 다시 동기화하세요. 음악은 PC에서 돌아옵니다. iPod에만 있는 사진과 파일은 돌아오지 않습니다."
   ],
   "linux": [
    "먼저 이 iPod이 동기화하는 컴퓨터에서 Finder나 iTunes와 동기화하세요. 마지막 동기화 이후의 재생 횟수와 등급은 이렇게 해야만 그 컴퓨터에 전달됩니다.",
    "RockWheel이 설치되면 그 컴퓨터에서 다시 동기화하세요. 음악이 돌아옵니다. iPod에만 있는 사진과 파일은 돌아오지 않습니다."
   ]
  },
  "stays": "{model, select, photo {iPod photo에는 Apple 소프트웨어가 RockWheel과 함께 남아 있습니다.} classic {iPod classic에는 Apple 소프트웨어가 RockWheel과 함께 남아 있습니다.} other {iPod Video에는 Apple 소프트웨어가 RockWheel과 함께 남아 있습니다.}}",
  "label": "확인하려면 ERASE 입력",
  "note": {
   "mac": "무엇이든 지우기 전에 macOS가 암호를 묻습니다. RockWheel이 완료되었다고 알릴 때까지 iPod을 연결해 두세요.",
   "windows": "무엇이든 지우기 전에 Windows가 권한을 묻습니다. RockWheel이 완료되었다고 알릴 때까지 iPod을 연결해 두세요.",
   "linux": "무엇이든 지우기 전에 시스템이 암호를 묻습니다. RockWheel이 완료되었다고 알릴 때까지 iPod을 연결해 두세요."
  },
  "cancel": "취소",
  "button": "지우고 설치"
 },
 "noVolumeHead": "iPod의 음악 볼륨이 없습니다",
 "noVolumeText": {
  "mac": "Mac이 iPod을 인식했지만 음악 볼륨을 마운트하지 않았습니다. 잠시 기다리거나, 분리했다가 다시 연결하세요. 그래도 나타나지 않으면(예: 끝나지 않은 지우기 후) Finder에서 iPod을 복원하세요. iPod을 선택하고 iPod 복원을 클릭합니다.",
  "windows": "Windows가 iPod을 인식했지만 드라이브 문자를 지정하지 않았습니다. Mac용으로 포맷되어 있을 수 있습니다. ‘iPod 확인’으로 알 수 있습니다.",
  "linux": "Linux가 iPod을 인식했지만 음악 볼륨을 마운트하지 않았습니다. 파일 관리자에서 iPod을 열거나, 분리했다가 다시 연결하세요."
 },
 "cantReadText": {
  "mac": "RockWheel에 iPod을 읽을 권한이 없습니다. 시스템 설정 › 개인정보 보호 및 보안 › 파일 및 폴더 › 이동식 볼륨에서 허용하세요.",
  "windows": "RockWheel이 iPod의 드라이브를 읽지 못했습니다.",
  "linux": "RockWheel이 iPod의 드라이브를 읽지 못했습니다."
 },
 "classicRemountText": {
  "mac": "iPod의 음악 볼륨이 RockWheel이 사용할 수 없는 방식으로 마운트되어 있습니다. 시작하면 RockWheel이 다시 마운트합니다.",
  "windows": "iPod의 음악 볼륨이 RockWheel이 사용할 수 없는 방식으로 마운트되어 있습니다. 시작하면 RockWheel이 다시 마운트합니다.",
  "linux": "iPod의 음악 볼륨이 RockWheel이 사용할 수 없는 방식으로 마운트되어 있습니다. 시작하면 RockWheel이 다시 마운트합니다. Linux가 암호를 물을 수 있습니다."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · {free} 사용 가능}}",
 "gb": "{n}GB",
 "noDevice": "iPod 없음",
 "onYourIpod": "내 iPod",
 "latest": "최신",
 "available": "사용 가능",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "기본 펌웨어만",
 "kindDev": "개발 빌드",
 "kindUnfinished": "업데이트 미완료",
 "kindOther": "다른 플레이어용 펌웨어({target})",
 "noRockWheel": "없음",
 "versionUnknown": "알 수 없음",
 "latestUnknown": "—",
 "latestOffline": "확인할 수 없음",
 "latestChecking": "확인 중…",
 "noRelease": {
  "offline": "이 컴퓨터가 오프라인이어서 RockWheel을 다운로드할 수 없습니다. 인터넷 연결을 확인하고 다시 시도하세요.",
  "unreachable": "GitHub에 연결할 수 없어 RockWheel을 다운로드할 수 없습니다. 인터넷 연결을 확인하고 다시 시도하세요.",
  "answered": "GitHub가 오류로 응답하여(HTTP {status}) RockWheel을 다운로드할 수 없습니다. 나중에 다시 시도하세요."
 },
 "offers": {
  "install": "RockWheel {to}을(를) 설치할 수 있습니다. 음악은 iPod에 그대로 남고, 기본 펌웨어도 남습니다.",
  "rockbox": "Rockbox입니다. 설정은 .rockbox-old라는 폴더에 보관됩니다.",
  "update": "{from} → {to} 업데이트를 사용할 수 있습니다. 설정, 보관함, 재생 횟수는 그대로 유지됩니다.",
  "up_to_date": "iPod에 최신 릴리스인 {version}이(가) 있습니다.",
  "newer": "{version}은(는) 최신 릴리스 {latest}보다 새로운 버전입니다.",
  "development_build": "개발 빌드입니다. 이 빌드에는 릴리스가 따로 제안되지 않습니다.",
  "unknown_version": "RockWheel이지만 버전을 읽을 수 없습니다.",
  "no_release": "",
  "not_supported": "이 iPod은 지원되지 않습니다. RockWheel은 iPod Video(5세대, 5.5세대)와 iPod photo에서 실행됩니다.",
  "no_build": "최신 릴리스 {version}에는 이 iPod용 RockWheel이 없습니다.",
  "finish": "{to}(으)로의 업데이트가 완료되지 않았습니다. 완료될 때까지 iPod은 이전 버전으로 시작합니다."
 },
 "go": {
  "install": "RockWheel {to} 설치",
  "update": "{to}(으)로 업데이트",
  "reinstall": "{version} 다시 설치",
  "finish": "{to}(으)로의 업데이트 완료",
  "erase": "지우고 RockWheel 설치…",
  "remount": "다시 마운트하고 계속"
 },
 "passwordNote": {
  "mac": "iPod의 디스크를 읽기 위해 macOS가 암호를 묻습니다. ‘iPod 확인’은 아무것도 쓰지 않습니다.",
  "windows": "iPod의 디스크를 읽기 위해 Windows가 권한을 묻습니다. ‘iPod 확인’은 아무것도 쓰지 않습니다.",
  "linux": "iPod의 디스크를 열기 위해 시스템이 암호를 묻습니다. ‘iPod 확인’은 아무것도 쓰지 않습니다."
 },
 "goNote": {
  "mac": "iPod의 디스크를 확인하기 위해 macOS가 암호를 한 번 묻습니다.",
  "windows": "iPod의 디스크를 확인하기 위해 Windows가 권한을 한 번 묻습니다.",
  "linux": "iPod의 디스크를 열기 위해 시스템이 암호를 묻습니다."
 },
 "cancelledNote": {
  "mac": "취소되었습니다. 아무것도 변경되지 않았습니다.",
  "windows": "취소되었습니다. 아무것도 변경되지 않았습니다.",
  "linux": "취소되었습니다. 아무것도 변경되지 않았습니다. 이 계정에 아직 암호를 설정하지 않았다면(새 Steam Deck처럼) Konsole을 열고 passwd를 입력하세요."
 },
 "resultHead": "확인 결과",
 "resultRaw": "전체 보고서",
 "cancelled": {
  "mac": "확인이 취소되었습니다. 아무것도 읽지 않았습니다.",
  "windows": "확인이 취소되었습니다. 아무것도 읽지 않았습니다.",
  "linux": "확인이 취소되었습니다. 아무것도 읽지 않았습니다. 이 계정에 아직 암호를 설정하지 않았다면(새 Steam Deck처럼) Konsole을 열고 passwd를 입력하세요."
 },
 "failed": "확인하지 못했습니다: {error}",
 "rows": {
  "model": "모델",
  "format": "포맷",
  "bootloader": "부트로더",
  "partition": "펌웨어 파티션",
  "sector": "섹터 크기",
  "osos": "기본 펌웨어 이미지",
  "next": "다음 이미지",
  "gap": "부트로더 뒤의 공간",
  "maxBoot": "그 자리에 들어가는 최대 부트로더",
  "method": "읽은 방법",
  "patcherError": "ipodpatcher",
  "directError": "직접 읽기",
  "refused": "거부됨"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "다른 iPod(모델 {number})",
 "formatWin": "Windows(FAT32), ‘winpod’",
 "formatMac": "Mac(HFS+), ‘macpod’",
 "bootloaderYes": "{name, select, none {설치됨, {n, plural, other {#바이트}}} other {설치됨, {n, plural, other {#바이트}}({name})}}",
 "bootloaderNo": "설치되지 않음",
 "bootloaderUnknown": "알 수 없음: 디스크를 읽지 못했습니다",
 "bytes": "{n, plural, other {#바이트}}",
 "osos": "{offset}에서 시작, 길이 {length}, 부트로더는 +{entry}",
 "methods": {
  "authopen": "macOS의 authopen",
  "direct": "직접 읽기",
  "helper": "도우미",
  "classic": "iPod 자체 파일"
 },
 "run": {
  "headUpdate": "{version}(으)로 업데이트하는 중",
  "headFinish": "{version}(으)로의 업데이트를 완료하는 중",
  "headFolder": "폴더에서 설치하는 중",
  "sub": "iPod을 연결해 두세요.",
  "files": {
   "now": "{version} 다운로드 중",
   "nowFolder": "파일 확인 중",
   "done": "다운로드 및 확인 완료",
   "doneFolder": "파일 확인 완료"
  },
  "ipod": {
   "now": "iPod 확인 중",
   "nowNote": {
    "mac": "macOS가 암호를 묻습니다",
    "windows": "Windows가 권한을 묻습니다",
    "linux": "시스템이 암호를 묻습니다"
   },
   "done": "iPod 확인 완료",
   "doneNote": "{model, select, photo {iPod photo, 업데이트 준비 완료} classic {iPod classic, 업데이트 준비 완료} other {iPod Video, 업데이트 준비 완료}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, RockWheel 준비 완료} classic {iPod classic, RockWheel 준비 완료} other {iPod Video, RockWheel 준비 완료}}"
  },
  "erase": {
   "now": "iPod을 지우고 Windows용으로 포맷하는 중",
   "nowNote": "iPod을 분리하지 마세요",
   "done": "지우고 Windows용으로 포맷함",
   "checked": "{model, select, photo {iPod photo, Mac용으로 포맷됨} classic {iPod classic, 포맷 준비 완료} other {iPod Video, Mac용으로 포맷됨}}"
  },
  "prepare": {
   "now": "RockWheel을 시작하도록 iPod 준비 중",
   "nowNote": {
    "mac": "",
    "windows": "Windows가 다시 권한을 묻습니다"
   },
   "done": "RockWheel을 시작할 준비가 된 iPod",
   "doneNote": "iPod 자체 펌웨어도 남습니다"
  },
  "copy": "RockWheel {version} 복사 중",
  "check": "복사본 확인 중",
  "eject": {
   "mac": "추출 중",
   "windows": "안전하게 제거하는 중"
  },
  "filesOf": "{total, plural, other {파일 #개 중 {done}개}}",
  "mbOf": "{total}MB 중 {done}MB",
  "stop": "중단",
  "stopping": "이 파일 다음에 중단합니다…"
 },
 "done": {
  "head": "RockWheel {version}이(가) iPod에 설치되었습니다",
  "ejected": {
   "mac": "iPod이 추출되었습니다.",
   "windows": "iPod을 안전하게 제거했습니다."
  },
  "next": "iPod을 분리하세요. 자동으로 {version}(으)로 다시 시작됩니다.",
  "firstSteps": {
   "mac": [
    "iPod을 분리하세요. 자동으로 다시 시작되지 않으면 다시 시작될 때까지 Menu와 가운데 버튼을 길게 누르세요.",
    "다시 연결하세요. Finder에 iPod으로 나타납니다. 거기서 음악을 동기화하세요. Finder에서 복원을 선택하지 마세요. iPod이 지워지고 RockWheel이 제거됩니다.",
    "분리하세요. 진행 막대가 움직이는 동안 보관함을 불러옵니다."
   ],
   "windows": [
    "iPod을 분리하세요. 자동으로 다시 시작되지 않으면 다시 시작될 때까지 Menu와 가운데 버튼을 길게 누르세요.",
    "다시 연결하세요. iTunes에 iPod으로 나타납니다. 거기서 음악을 동기화하세요. iTunes에서 복원을 선택하지 마세요. iPod이 지워지고 RockWheel이 제거됩니다.",
    "분리하세요. 진행 막대가 움직이는 동안 보관함을 불러옵니다."
   ],
   "linux": [
    "iPod을 분리하세요. 자동으로 다시 시작되지 않으면 다시 시작될 때까지 Menu와 가운데 버튼을 길게 누르세요.",
    "다시 연결하세요. Mac의 Finder나 PC의 iTunes로 음악을 동기화하거나, 파일 관리자에서 노래를 복사하세요. iPod이 보관함에 추가합니다. 복원하지 마세요. iPod이 지워지고 RockWheel이 제거됩니다.",
    "분리하세요. 진행 막대가 움직이는 동안 보관함을 불러옵니다."
   ]
  },
  "convertedStep": "다시 연결하세요. Finder에 iPod으로 나타납니다. 거기서 동기화하면 음악이 Mac에서 돌아옵니다. Finder에서 복원을 선택하지 마세요. iPod이 지워지고 RockWheel이 제거됩니다.",
  "firstNote": "{model, select, photo {대신 기본 펌웨어를 시작하려면 시작하는 동안 Hold 스위치를 켜세요.} classic {대신 Apple 소프트웨어를 시작하려면 시작하는 동안 Hold 스위치를 켜세요.} other {대신 기본 펌웨어를 시작하려면(예: 동영상) 시작하는 동안 Hold 스위치를 켜세요.}}",
  "rewritten": "{n, plural, other {파일 #개를 두 번 썼습니다. 첫 번째 복사본을 다시 읽었을 때 같지 않았습니다.}}",
  "gamesMissing": "이 파일에는 추가 게임이 없어서 게임은 그대로 두었습니다.",
  "button": "완료",
  "classicNote": {
   "mac": "Finder에서 업데이트나 복원을 선택하지 마세요. 업데이트하면 RockWheel 부트로더가 제거되고, 복원하면 iPod이 지워집니다.",
   "windows": "iTunes에서 업데이트나 복원을 선택하지 마세요. 업데이트하면 RockWheel 부트로더가 제거되고, 복원하면 iPod이 지워집니다.",
   "linux": "Finder나 iTunes에서 업데이트나 복원을 선택하지 마세요. 업데이트하면 RockWheel 부트로더가 제거되고, 복원하면 iPod이 지워집니다."
  },
  "bootloaderOffered": "이 iPod의 부트로더는 아직 RockWheel 것이 아닐 수 있습니다. ‘부트로더 다시 설치…’가 iPod의 업데이트 모드를 통해 설치합니다.",
  "bootloaderIfApple": "iPod을 분리하세요. 파일은 업데이트되었습니다. 그다음 iPod이 Apple 소프트웨어를 시작하면 ‘부트로더 다시 설치…’로 RockWheel 부트로더를 설치할 수 있습니다.",
  "rockboxBootloaderStays": "iPod을 분리하세요. 파일은 업데이트되었고, Rockbox 부트로더가 있으면 그것이 파일을 시작합니다. ‘부트로더 다시 설치…’로 이를 RockWheel 부트로더로 바꿀 수 있으며, 대신 Apple 소프트웨어가 시작되는 경우에도 설치할 수 있습니다.",
  "descriptionUnread": {
   "mac": "Finder에 이 iPod이 120GB 모델로 표시됩니다. 이번에는 RockWheel이 iPod이 스스로를 어떻게 설명하는지 읽지 못했습니다. 바로잡으려면 Apple 디스크 모드로 다시 연결하고 RockWheel을 실행하세요.",
   "windows": "iTunes에 이 iPod이 120GB 모델로 표시됩니다. 이번에는 RockWheel이 iPod이 스스로를 어떻게 설명하는지 읽지 못했습니다. 바로잡으려면 Apple 디스크 모드로 다시 연결하고 RockWheel을 실행한 다음, Windows가 물으면 허용하세요.",
   "linux": "Finder와 iTunes에 이 iPod이 120GB 모델로 표시됩니다. 이번에는 RockWheel이 iPod이 스스로를 어떻게 설명하는지 읽지 못했습니다. 바로잡으려면 Apple 디스크 모드로 다시 연결하고 RockWheel을 실행한 다음, 요청하면 암호를 입력하세요."
  },
  "descriptionUnsaved": {
   "mac": "Finder에 이 iPod이 120GB 모델로 표시됩니다. RockWheel이 iPod이 스스로를 어떻게 설명하는지 저장하지 못했습니다.",
   "windows": "iTunes에 이 iPod이 120GB 모델로 표시됩니다. RockWheel이 iPod이 스스로를 어떻게 설명하는지 저장하지 못했습니다.",
   "linux": "Finder와 iTunes에 이 iPod이 120GB 모델로 표시됩니다. RockWheel이 iPod이 스스로를 어떻게 설명하는지 저장하지 못했습니다."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod에 여유 공간이 {short_mb}MB 더 필요합니다",
   "text": {
    "mac": "공간을 확보한 다음(Finder에서 앨범 몇 개를 제거) 다시 시도하세요. iPod에서 변경된 것은 없습니다.",
    "windows": "공간을 확보한 다음(iTunes에서 앨범 몇 개를 제거) 다시 시도하세요. iPod에서 변경된 것은 없습니다.",
    "linux": "공간을 확보한 뒤(iPod에서 음악을 조금 지운 뒤) 다시 시도하세요. iPod에서 아무것도 변경되지 않았습니다."
   }
  },
  "download": {
   "head": "RockWheel을 다운로드하지 못했습니다",
   "text": "인터넷 연결을 확인하고 계속을 누르세요."
  },
  "damaged": {
   "head": "다운로드한 파일이 손상되었습니다",
   "text": "체크섬이 일치하지 않아 아무것도 복사하지 않았습니다. 나중에 다시 시도하세요."
  },
  "unknown_bootloader": {
   "head": "부트로더가 예상한 것과 다릅니다",
   "text": "이 릴리스의 부트로더는 이 앱이 아는 것이 아닙니다. 아무것도 복사하지 않았습니다."
  },
  "missing": {
   "head": "그 폴더에는 이 iPod용 RockWheel이 없습니다",
   "text": "RockWheel 릴리스 폴더나 rockbox.zip이 들어 있는 빌드 폴더를 선택하세요."
  },
  "no_build": {
   "head": "이 릴리스에는 이 iPod용 RockWheel이 없습니다",
   "text": "이 iPod용 RockWheel이 있는 폴더에서 설치하거나, 이를 포함한 릴리스를 기다리세요. 아무것도 변경되지 않았습니다."
  },
  "archive": {
   "head": "파일을 읽을 수 없습니다",
   "text": "펌웨어 압축 파일이 손상되었거나 이 iPod용 RockWheel이 아닙니다. 아무것도 복사하지 않았습니다."
  },
  "files": {
   "head": "파일을 읽을 수 없습니다",
   "text": "문제를 알리려면 보고서를 복사하세요."
  },
  "no_ipod": {
   "head": "iPod이 연결되어 있지 않습니다",
   "text": "연결하고 계속을 누르세요."
  },
  "no_volume": {
   "head": "iPod의 음악 볼륨이 없습니다",
   "text": "잠시 기다리거나 iPod을 분리했다가 다시 연결한 다음 계속을 누르세요."
  },
  "more_than_one": {
   "head": "iPod이 두 대 이상 연결되어 있습니다",
   "text": "설치할 iPod만 연결해 두세요."
  },
  "mac_formatted": {
   "head": {
    "mac": "이 iPod은 Mac용으로 포맷되어 있습니다",
    "windows": "이 iPod은 Windows용으로 포맷되어 있지 않습니다"
   },
   "text": {
    "mac": "RockWheel에는 Windows 포맷(FAT32)이 필요합니다. 돌아가서 ‘지우고 RockWheel 설치…’를 선택해 바꾸세요. 아무것도 변경되지 않았습니다.",
    "windows": "RockWheel에는 Windows 포맷(FAT32)이 필요합니다. 이 PC의 iTunes에서 iPod을 복원하세요. 그러면 FAT32로 포맷되고 지워집니다. 아무것도 변경되지 않았습니다.",
    "linux": "RockWheel에는 Windows 포맷(FAT32)이 필요하지만, Linux에서는 이 앱이 아직 포맷을 바꿀 수 없습니다. Windows PC의 iTunes에서 iPod을 복원하거나 Mac의 RockWheel로 바꾸세요. 아무것도 변경되지 않았습니다."
   }
  },
  "erase_failed": {
   "head": "iPod을 지울 수 없습니다",
   "text": "새 포맷이 기록되지 않았습니다. iPod은 이전 그대로 Mac용 포맷이며 음악도 그대로입니다. 다시 연결한 후 다시 시도하세요."
  },
  "erase_half": {
   "head": "iPod이 절반만 지워졌습니다",
   "text": "이제 디스크에 온전한 포맷이 없습니다. Finder에서 복원하세요. iPod을 선택하고 iPod 복원을 클릭하면 Apple 소프트웨어와 Mac 포맷이 다시 설치됩니다. 그런 다음 RockWheel을 다시 실행하세요. Finder에 iPod이 보이지 않으면 먼저 디스크 모드로 전환하세요. 다시 시작될 때까지 Menu와 Select를 누른 다음 Select와 Play를 누릅니다."
  },
  "format_failed": {
   "head": "iPod을 포맷할 수 없습니다",
   "text": "iPod은 지워졌고 새 음악 볼륨을 기록하지 못했습니다. Finder에서 복원하세요. iPod을 선택하고 iPod 복원을 클릭합니다. 그런 다음 RockWheel을 다시 실행하세요."
  },
  "erase_not_seen": {
   "head": "Mac이 iPod의 새 포맷을 인식하지 못했습니다",
   "text": "iPod은 지워지고 Windows용으로 포맷되었으며 Apple 소프트웨어는 계속 시작됩니다. 분리했다가 다시 연결하고 RockWheel을 실행하세요. 거기서부터 설치가 이어집니다. RockWheel이 설치되면 iPod을 Finder와 동기화해 음악을 되찾으세요."
  },
  "convert_refused": {
   "head": "RockWheel이 이 iPod의 포맷을 바꿀 수 없습니다",
   "text": "디스크가 RockWheel이 iPod Video, photo 또는 classic에 대해 예상하는 구조가 아니어서 아무것도 지우지 않았습니다. issue용 보고서를 복사하세요."
  },
  "not_supported": {
   "head": "이 iPod은 지원되지 않습니다",
   "text": "RockWheel은 iPod Video(5세대, 5.5세대), iPod photo, iPod classic에서 실행됩니다. 아무것도 변경되지 않았습니다."
  },
  "not_supported_layout": {
   "head": "이 iPod은 지원되지 않습니다",
   "text": {
    "mac": "RockWheel은 iPod Video(5세대, 5.5세대)와 iPod photo에서 실행되며, 이 iPod의 디스크는 그 기기들처럼 구성되어 있지 않습니다. 그중 하나라면 Finder에서 복원한 다음(iPod이 지워집니다) RockWheel을 설치하세요. 아무것도 변경되지 않았습니다.",
    "windows": "RockWheel은 iPod Video(5세대, 5.5세대)와 iPod photo에서 실행되며, 이 iPod의 디스크는 그 기기들처럼 구성되어 있지 않습니다. 그중 하나라면 iTunes 또는 Apple Devices에서 복원한 다음(iPod이 지워집니다) RockWheel을 설치하세요. 아무것도 변경되지 않았습니다.",
    "linux": "RockWheel은 iPod Video(5세대 및 5.5세대)와 iPod photo에서 동작하는데, 이 iPod의 디스크는 그 구성이 아닙니다. 그중 하나라면 Mac의 Finder나 PC의 iTunes에서 복원한 다음(지워집니다) RockWheel을 설치하세요. 아무것도 변경되지 않았습니다."
   }
  },
  "old_firmware": {
   "head": "이 iPod에는 먼저 Apple의 최신 소프트웨어가 필요합니다",
   "text": {
    "mac": "이 iPod의 Apple 소프트웨어는 {has}이며 RockWheel에는 {needs}이(가) 필요합니다. Finder에서 iPod을 선택하고 복원이 아닌 업데이트를 클릭하세요. 업데이트하면 음악이 그대로 유지됩니다. 그런 다음 RockWheel을 다시 실행하세요. 아무것도 변경되지 않았습니다.",
    "windows": "이 iPod의 Apple 소프트웨어는 {has}이며 RockWheel에는 {needs}이(가) 필요합니다. iTunes에서 iPod을 선택하고 복원이 아닌 업데이트를 클릭하세요. 업데이트하면 음악이 그대로 유지됩니다. 그런 다음 RockWheel을 다시 실행하세요. 아무것도 변경되지 않았습니다.",
    "linux": "이 iPod의 Apple 소프트웨어는 {has}이며 RockWheel에는 {needs}이(가) 필요합니다. Mac의 Finder나 PC의 iTunes에서 iPod을 선택하고 복원이 아닌 업데이트를 클릭하세요. 업데이트하면 음악이 그대로 유지됩니다. 그런 다음 RockWheel을 다시 실행하세요. 아무것도 변경되지 않았습니다."
   },
   "classicWhy": "RockWheel을 설치하기 전에 업데이트하세요. 나중에 업데이트하면 RockWheel 부트로더가 제거됩니다."
  },
  "unreadable": {
   "head": "iPod을 읽을 수 없습니다",
   "text": "다시 연결하고 계속을 누르세요."
  },
  "not_allowed": {
   "head": "암호가 받아들여지지 않았습니다",
   "text": {
    "mac": "iPod의 디스크를 읽고 준비하려면 관리자 암호가 필요합니다. 아무것도 변경되지 않았습니다.",
    "windows": "iPod의 디스크를 읽고 준비하려면 관리자 암호가 필요합니다. 아무것도 변경되지 않았습니다.",
    "linux": "iPod의 디스크를 읽고 준비하려면 관리자 암호가 필요합니다. 아무것도 변경되지 않았습니다. 이 계정에 아직 암호를 설정하지 않았다면(새 Steam Deck처럼) Konsole을 열고 passwd를 입력하세요."
   }
  },
  "no_password": {
   "head": "시스템이 암호를 물을 수 없었습니다",
   "text": "iPod의 디스크를 열려면 암호가 필요합니다. Steam Deck에서는 먼저 암호를 설정하세요. Konsole을 열고 passwd를 입력합니다. 그런 다음 다시 시도하세요. 아무것도 변경되지 않았습니다."
  },
  "no_udisks": {
   "head": "RockWheel에는 udisks2가 필요합니다",
   "text": "RockWheel은 udisks2를 통해 iPod을 찾아 여는데, 이 컴퓨터에서는 udisks2가 실행되고 있지 않습니다. 시스템의 udisks2 패키지를 설치하거나, 터미널에서 스크립트로 RockWheel을 설치하세요."
  },
  "no_bootloader_file": {
   "head": "이 파일로는 새 iPod을 준비할 수 없습니다",
   "text": "처음 설치하려면 이 iPod용 릴리스의 부트로더가 필요합니다. 릴리스 폴더를 선택하거나 최신 릴리스를 설치하세요. 아무것도 변경되지 않았습니다."
  },
  "prepare_refused": {
   "head": "iPod을 준비할 수 없습니다",
   "text": "펌웨어 배치가 예상과 다릅니다. 문제를 알리려면 보고서를 복사하세요. 아무것도 변경되지 않았습니다."
  },
  "restore_ipod": {
   "head": "이 iPod의 펌웨어에는 RockWheel을 설치할 수 없습니다",
   "text": {
    "mac": "이 iPod의 펌웨어 파티션은 설치 프로그램이 안전하게 바꿀 수 없는 방식으로 구성되어 있어 아무것도 변경하지 않았습니다. Finder에서 iPod을 복원하면 다시 구성됩니다. iPod을 선택하고 iPod 복원을 클릭하세요. 이렇게 하면 iPod이 지워지고 다른 앱이 Apple 소프트웨어에 적용한 변경 사항도 사라집니다. 그런 다음 음악을 다시 동기화하세요. 그리고 RockWheel을 설치하세요.",
    "windows": "이 iPod의 펌웨어 파티션은 설치 프로그램이 안전하게 바꿀 수 없는 방식으로 구성되어 있어 아무것도 변경하지 않았습니다. iTunes 또는 Apple Devices에서 iPod을 복원하면 다시 구성됩니다. 이렇게 하면 iPod이 지워지고 다른 앱이 Apple 소프트웨어에 적용한 변경 사항도 사라집니다. 그런 다음 음악을 다시 동기화하세요. 그리고 RockWheel을 설치하세요.",
    "linux": "펌웨어 파티션이 설치 프로그램이 안전하게 바꿀 수 없는 방식으로 구성되어 있어 아무것도 변경하지 않았습니다. Mac의 Finder나 PC의 iTunes에서 iPod을 복원하면 다시 구성됩니다. iPod이 지워지고 다른 앱이 Apple 소프트웨어에 한 변경도 사라지니, 나중에 음악을 다시 넣으세요. 그런 다음 RockWheel을 설치하세요."
   }
  },
  "cut_short": {
   "head": "지난번 설치가 중간에 끊겼습니다",
   "text": {
    "mac": "그 설치가 변경한 내용의 사본이 이 컴퓨터에서 손상되었거나 없어 RockWheel이 설치를 마치거나 되돌릴 수 없습니다. iPod의 펌웨어가 절반쯤 바뀌었을 수 있습니다. Finder에서 iPod을 복원한 다음(iPod을 선택하고 iPod 복원을 클릭하세요. iPod이 지워집니다) RockWheel을 설치하세요.",
    "windows": "그 설치가 변경한 내용의 사본이 이 컴퓨터에서 손상되었거나 없어 RockWheel이 설치를 마치거나 되돌릴 수 없습니다. iPod의 펌웨어가 절반쯤 바뀌었을 수 있습니다. iTunes 또는 Apple Devices에서 iPod을 복원한 다음(iPod이 지워집니다) RockWheel을 설치하세요.",
    "linux": "그 설치가 바꾼 내용에 대한 이 컴퓨터의 사본이 손상되었거나 없어서 RockWheel이 완료하거나 되돌릴 수 없습니다. iPod의 펌웨어가 반쯤 바뀌었을 수 있습니다. Mac의 Finder나 PC의 iTunes에서 iPod을 복원한 다음(지워집니다) RockWheel을 설치하세요."
   }
  },
  "backup": {
   "head": "RockWheel이 백업을 보관하지 못했습니다",
   "text": "변경하는 내용의 사본을 먼저 이 컴퓨터에 보관하는데, 그러지 못했습니다. 아무것도 변경되지 않았습니다."
  },
  "backup_room": {
   "head": "이 컴퓨터에 백업을 저장할 공간이 없습니다",
   "text": "RockWheel은 iPod을 변경하기 전에 변경하는 내용의 사본을 이 컴퓨터에 보관하며, 여기에 {short_mb}MB의 여유 공간이 필요합니다. 공간을 확보한 다음 계속을 누르세요. 아무것도 변경되지 않았습니다."
  },
  "unmount": {
   "head": "iPod을 사용 중입니다",
   "text": "{by, select, none {iPod에서 열려 있는 윈도우를 모두 닫고 계속을 누르세요. 아무것도 변경되지 않았습니다.} other {{by}에서 iPod을 사용 중입니다. 종료하고 계속을 누르세요. 아무것도 변경되지 않았습니다.}}"
  },
  "rolled_back": {
   "head": "iPod을 준비하지 못했습니다",
   "text": "쓴 내용을 다시 읽었을 때 같지 않아서 RockWheel이 iPod을 원래대로 되돌렸습니다. 다시 연결하고 계속을 눌러 다시 시도하세요."
  },
  "restore_failed": {
   "head": "iPod이 절반만 준비된 상태로 남았습니다",
   "text": "RockWheel이 변경한 내용을 이 컴퓨터에 보관했습니다. iPod을 다시 연결하고 계속을 누르세요. 먼저 변경을 마치거나 되돌립니다. 그동안 iPod이 시작되지 않아도 디스크 모드는 작동합니다. 다시 시작되는 동안 가운데 버튼과 Play를 길게 누르세요."
  },
  "backup_copy": {
   "head": "RockWheel이 백업을 보관하지 못했습니다",
   "text": "iPod의 백업을 앱 폴더로 복사하지 못해서 보고서에 적힌 위치에 그대로 두었습니다. 문제를 알리려면 보고서를 복사하세요."
  },
  "fda_refused": {
   "head": "macOS가 여전히 iPod의 디스크를 거부합니다",
   "text": "전체 디스크 접근 권한이 켜져 있지만 macOS가 여전히 RockWheel이 iPod의 디스크에 접근하도록 허용하지 않았습니다. 문제를 알리려면 보고서를 복사하세요. 아무것도 변경되지 않았습니다."
  },
  "prepare_failed": {
   "head": "iPod을 준비하지 못했습니다",
   "text": "iPod에서 변경된 것은 없습니다. 이유는 세부사항에 있습니다. 계속을 눌러 다시 시도하고, 다시 일어나면 보고서를 복사하세요."
  },
  "check_unknown": {
   "head": "iPod의 디스크를 읽지 못했습니다",
   "text": "iPod을 다시 연결하고 계속을 누르세요. 아무것도 변경되지 않았습니다."
  },
  "check_failed": {
   "head": "iPod을 확인하지 못했습니다",
   "text": "iPod을 다시 연결하고 계속을 누르세요. 아무것도 변경되지 않았습니다."
  },
  "ipod_changed": {
   "head": "iPod이 바뀌었습니다",
   "text": "처음에 사용한 iPod만 연결한 다음 다시 시도하세요."
  },
  "write": {
   "head": "복사가 중단되었습니다",
   "text": "iPod을 다시 연결하고 계속을 누르세요. 업데이트가 여기서부터 이어집니다. 그때까지 iPod은 이전 버전으로 시작합니다."
  },
  "full": {
   "head": "iPod이 가득 찼습니다",
   "text": "공간을 확보하고 계속을 누르세요. 그때까지 iPod은 이전 버전으로 시작합니다."
  },
  "read": {
   "head": "복사본을 다시 읽지 못했습니다",
   "text": "iPod을 다시 연결하고 계속을 눌러 다시 확인하세요."
  },
  "remount": {
   "head": "복사본을 확인하지 못했습니다",
   "text": "{by, select, none {iPod에서 열려 있는 Finder 윈도우를 모두 닫고 계속을 누르세요.} other {{by}에서 iPod을 사용 중입니다. 종료하고 계속을 누르세요.}}",
   "lost": "RockWheel이 확인을 위해 마운트 해제한 후 iPod의 음악 볼륨이 다시 마운트되지 않았습니다. iPod을 다시 연결하고 계속을 눌러 복사본을 다시 확인하세요.",
   "otherDisk": "iPod의 볼륨이 이 iPod인지 RockWheel이 확인할 수 없는 디스크에 다시 나타나서 그 디스크에서는 아무것도 읽지 않았습니다. 처음에 사용한 iPod만 연결한 다음 계속을 누르세요.",
   "busy": "iPod의 볼륨이 계속 사용 중이어서 확인을 위해 마운트 해제할 수 없었고, macOS는 무엇이 사용 중인지 알려 주지 않았습니다. iPod을 사용 중일 수 있는 앱을 모두 종료하고 계속을 누르세요."
  },
  "mismatch": {
   "head": "복사본이 두 번 모두 일치하지 않았습니다",
   "text": "파일을 다시 쓴 뒤에도 다르게 읽혔습니다. iPod의 디스크에 문제가 있을 수 있습니다. 문제를 알리려면 보고서를 복사한 다음 계속을 눌러 한 번 더 시도하세요."
  },
  "generic": {
   "head": "문제가 발생했습니다",
   "text": "문제를 알리려면 보고서를 복사하세요."
  },
  "afterErase": "iPod은 지워졌고 이제 Windows 포맷입니다. Apple 소프트웨어는 계속 시작됩니다. 계속을 클릭해 RockWheel을 설치하세요. 설치되면 iPod을 Finder와 동기화해 음악을 되찾으세요.",
  "erasedNote": "iPod은 이미 지워졌고 Windows 포맷입니다. RockWheel이 설치되면 Finder와 동기화해 음악을 되찾으세요.",
  "nothingChanged": "아무것도 변경되지 않았습니다.",
  "cancelledHead": "암호 대화상자가 취소되었습니다",
  "classic_erase_failed": {
   "head": "iPod을 지울 수 없었습니다",
   "text": "새 포맷이 적용되지 않았습니다. iPod은 음악과 함께 그대로입니다. 다시 연결하고 다시 시도하세요."
  },
  "classic_unfinished": {
   "head": "iPod의 Windows 포맷 전환이 끝나지 않았습니다",
   "text": "iPod이 지워졌습니다. Apple 디스크 모드로 다시 연결하고 RockWheel을 실행하세요. iPod을 한 번 더 포맷합니다. Windows에서 포맷하지 마세요."
  },
  "classic_damaged": {
   "head": "iPod의 디스크를 원래대로 되돌릴 수 없었습니다",
   "text": "iPod이 지워졌습니다. Finder나 iTunes에서 복원하세요. 다시 포맷되고, 동기화하면 음악이 돌아옵니다. issue용 보고서를 복사하세요."
  },
  "classic_not_seen": {
   "head": "컴퓨터가 iPod의 새 포맷을 인식하지 못했습니다",
   "text": "iPod이 지워지고 Windows용으로 포맷되었습니다. 분리한 다음 Apple 디스크 모드로 다시 연결하고 RockWheel을 실행하세요. 거기서부터 설치합니다."
  },
  "remove_failed": {
   "head": "RockWheel을 제거할 수 없었습니다",
   "text": "아무것도 변경되지 않았습니다. 이유는 세부사항에 있습니다."
  },
  "remove_damaged": {
   "head": "iPod의 펌웨어 파티션이 손상되었을 수 있습니다",
   "text": "쓴 내용이 똑같이 읽히지 않았고, 이전 내용을 되돌릴 수 없었습니다. Finder나 iTunes에서 iPod을 복원하세요. 복원하면 iPod이 지워지고, 동기화하면 음악이 돌아옵니다. issue용 보고서를 복사하세요."
  },
  "remove_nothing": {
   "head": "이 iPod에는 RockWheel 부트로더가 없습니다",
   "text": "이미 Apple 소프트웨어를 시작합니다. 아무것도 변경되지 않았습니다."
  }
 },
 "stopped": {
  "head": "중단됨",
  "text": "업데이트가 완료되지 않았습니다. 완료될 때까지 iPod은 이전 버전으로 시작합니다. 다음에 앱에서 완료하도록 제안합니다.",
  "textEarly": "iPod에서 변경된 것은 없습니다."
 },
 "copyReport": "보고서 복사",
 "copied": "복사됨",
 "continueButton": "계속",
 "finishButton": "업데이트 완료",
 "back": "뒤로",
 "details": "세부사항",
 "fda": {
  "head": "RockWheel이 iPod의 디스크에 접근하도록 허용하세요",
  "text": "암호를 입력해도 macOS가 RockWheel이 iPod의 디스크를 읽거나 준비하도록 허용하지 않았습니다. 전체 디스크 접근 권한이 한 번 필요합니다.",
  "steps": [
   "시스템 설정 › 개인정보 보호 및 보안 › 전체 디스크 접근 권한을 여세요.",
   "RockWheel을 켜세요. 목록에 없으면 +로 추가하세요. 응용 프로그램 폴더에 있습니다.",
   "macOS가 RockWheel을 종료하라고 하면 종료한 다음 다시 여세요.",
   "다시 시도를 누르세요."
  ],
  "open": "시스템 설정 열기",
  "again": "다시 시도",
  "note": "RockWheel은 iPod의 디스크에만 이 권한을 사용합니다. 나중에 다시 끌 수 있습니다."
 },
 "options": {
  "head": "옵션",
  "games": {
   "title": "추가 게임",
   "text": "기타 › 게임에 있는 Rockbox 게임 8개, 업데이트할 때마다 최신으로 유지됩니다.",
   "always": "{games} 게임은 항상 있습니다.",
   "pendingOn": "설치하거나 업데이트할 때 추가 게임이 추가됩니다.",
   "pendingOff": "설치하거나 업데이트할 때 추가 게임이 제거됩니다.",
   "pendingAdd": "{n, plural, other {설치하거나 업데이트할 때 {games} 게임이 추가됩니다.}}",
   "pendingDrop": "{n, plural, other {설치하거나 업데이트할 때 {games} 게임이 제거됩니다.}}",
   "noIpod": "선택하려면 iPod을 연결하세요.",
   "noGames": "최신 릴리스에는 이 iPod용 추가 게임이 없습니다.",
   "names": {
    "2048": "2048",
    "bubbles": "버블",
    "clix": "Clix",
    "reversi": "리버시",
    "rockblox": "Rockblox",
    "sokoban": "소코반",
    "spacerocks": "Space Rocks",
    "sudoku": "스도쿠",
    "brickmania": "벽돌깨기",
    "solitaire": "솔리테어",
    "jewels": "보석",
    "minesweeper": "지뢰 찾기",
    "blackjack": "블랙잭"
   }
  },
  "folders": {
   "title": "플레이리스트 폴더",
   "text": {
    "mac": "Finder는 플레이리스트 폴더를 이 iPod에 동기화하지 않습니다. 음악 앱에서 가져오면 다음 동기화 후에 나타납니다.",
    "windows": "iTunes는 플레이리스트 폴더를 이 iPod에 동기화하지 않습니다. iTunes에서 가져오면 다음 동기화 후에 나타납니다."
   },
   "more": {
    "mac": "폴더를 바꾸면 다시 가져오세요. 폴더 이름과 그 안의 플레이리스트만 iPod으로 갑니다.",
    "windows": "폴더를 바꾸면 다시 가져오세요. 폴더 이름과 그 안의 플레이리스트만 iPod으로 갑니다."
   },
   "hint": {
    "mac": "macOS가 RockWheel이 음악 앱의 플레이리스트를 읽어도 되는지 한 번 묻습니다.",
    "windows": "Apple 웹사이트의 iTunes가 필요합니다. Microsoft Store의 iTunes는 읽을 수 없습니다."
   },
   "go": {
    "mac": "음악 앱에서 가져오기",
    "windows": "iTunes에서 가져오기"
   },
   "reading": {
    "mac": "음악 앱의 플레이리스트를 읽는 중…",
    "windows": "iTunes의 플레이리스트를 읽는 중…"
   },
   "done": "{folders, plural, other {폴더 #개(플레이리스트 {playlists, plural, other {#개}})를 iPod으로 보냈습니다. 다음 동기화 후에 나타납니다.}}",
   "none": {
    "mac": "음악 앱에 플레이리스트 폴더가 없어서 아무것도 쓰지 않았습니다. iPod은 기존 폴더를 그대로 유지합니다. 음악 앱을 방금 열었다면 보관함을 불러올 때까지 기다린 다음 다시 시도하세요.",
    "windows": "iTunes에 플레이리스트 폴더가 없어서 아무것도 쓰지 않았습니다. iPod은 기존 폴더를 그대로 유지합니다. iTunes를 방금 열었다면 보관함을 불러올 때까지 기다린 다음 다시 시도하세요."
   },
   "needsRockWheel": "폴더는 iPod의 RockWheel 폴더로 들어가므로, 먼저 RockWheel을 설치하세요.",
   "openAutomation": "시스템 설정 열기",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel에 음악 앱을 읽을 권한이 없습니다. 시스템 설정 › 개인정보 보호 및 보안 › 자동화에서 RockWheel 아래의 음악을 켜고 다시 시도하세요. 아무것도 쓰지 않았습니다.",
     "windows": "iTunes가 거부했습니다. 아무것도 쓰지 않았습니다."
    },
    "no_answer": {
     "mac": "음악 앱이 응답하지 않았습니다. 음악 앱을 열고, 표시된 윈도우를 모두 닫은 다음 다시 시도하세요. 아무것도 쓰지 않았습니다.",
     "windows": "iTunes가 응답하지 않았습니다. iTunes를 열고, 표시된 윈도우를 모두 닫은 다음 다시 시도하세요. 아무것도 쓰지 않았습니다."
    },
    "no_itunes": "iTunes에 연결할 수 없습니다. Apple 웹사이트에서 iTunes를 설치하고(Microsoft Store의 iTunes는 읽을 수 없습니다) 한 번 연 다음 다시 시도하세요. 아무것도 쓰지 않았습니다.",
    "unreadable": {
     "mac": "음악 앱의 응답을 읽을 수 없습니다. 아무것도 쓰지 않았습니다.",
     "windows": "iTunes의 응답을 읽을 수 없습니다. 아무것도 쓰지 않았습니다."
    },
    "failed": {
     "mac": "음악 앱의 플레이리스트를 읽지 못했습니다. 아무것도 쓰지 않았습니다.",
     "windows": "iTunes의 플레이리스트를 읽지 못했습니다. 아무것도 쓰지 않았습니다."
    },
    "no_rockwheel": "먼저 RockWheel을 설치하세요. 폴더는 iPod의 RockWheel 폴더로 들어갑니다. 아무것도 쓰지 않았습니다.",
    "no_ipod": "iPod을 연결한 다음 다시 시도하세요. 아무것도 쓰지 않았습니다.",
    "more_than_one": "iPod이 두 대 이상 연결되어 있습니다. 한 대만 남기고 다시 시도하세요. 아무것도 쓰지 않았습니다.",
    "mac_formatted": "이 iPod에는 먼저 Windows 포맷(FAT32)이 필요합니다. 아무것도 쓰지 않았습니다.",
    "no_volume": "iPod의 음악 볼륨이 없습니다. 잠시 기다린 다음 다시 시도하세요. 아무것도 쓰지 않았습니다.",
    "ipod_changed": "플레이리스트를 읽는 동안 iPod이 바뀌었습니다. 다시 연결한 다음 다시 시도하세요. 아무것도 쓰지 않았습니다.",
    "write": "폴더를 iPod에 쓰지 못했습니다. 다시 연결한 다음 다시 가져오세요.",
    "generic": "문제가 발생했습니다. 아무것도 쓰지 않았습니다."
   }
  },
  "covers": {
   "title": "앨범 표지",
   "line": {
    "awaitingSync": "앨범 표지가 아직 동기화되지 않았습니다. iPod을 동기화하세요.",
    "waiting": "{n, plural, other {앨범 표지 #개가 아직 동기화되지 않았습니다. 다시 동기화하세요.}}",
    "cantShow": "{n, plural, =1 {앨범 표지 1개를 iPod에서 표시할 수 없습니다. 아래 버튼을 클릭하면 iPod이 표시할 수 있는 사본을 만듭니다.} other {앨범 표지 #개를 iPod에서 표시할 수 없습니다. 아래 버튼을 클릭하면 iPod이 표시할 수 있는 사본을 만듭니다.}}",
    "noArtwork": {
     "mac": "{n, plural, other {노래 #곡에 음악 앱의 앨범 표지가 없습니다. 음악 앱에서 앨범 표지를 추가한 다음 동기화하세요.}}",
     "windows": "{n, plural, other {노래 #곡에 iTunes의 앨범 표지가 없습니다. iTunes에서 앨범 표지를 추가한 다음 동기화하세요.}}",
     "linux": "{n, plural, other {노래 #곡에 동기화에 쓰는 앱의 앨범 표지가 없습니다. 그 앱에서 앨범 표지를 추가한 다음 동기화하세요.}}"
    },
    "blurry": "메인 메뉴에서 일부 앨범 표지가 흐릿하게 보입니다. iPod에서 ‘동기화된 앨범 표지 다시 만들기’를 선택한 다음 동기화하세요.",
    "allFine": "모든 앨범 표지가 iPod에 있습니다."
   },
   "go": "직접 추가한 노래의 앨범 표지 만들기",
   "goCount": "{n, plural, other {직접 추가한 노래 #곡의 앨범 표지 만들기}}",
   "synced": "동기화된 노래는 컴퓨터에서 앨범 표지를 받습니다.",
   "allSynced": "이 iPod의 모든 노래는 동기화된 노래입니다. 앨범 표지는 컴퓨터에서 옵니다."
  },
  "extcovers": {
   "hint": "그림은 노래 자체나 노래 옆의 cover.jpg 또는 folder.jpg에서 가져옵니다.",
   "stop": "중단",
   "stopping": "중단하는 중…",
   "reading": "iPod의 노래를 읽는 중…",
   "readingCount": "iPod의 노래를 읽는 중… {done}/{total}",
   "making": "앨범 표지를 만드는 중… {done}/{total}",
   "writing": "앨범 표지를 iPod에 쓰는 중…",
   "done": "{n, plural, other {앨범 표지 #개를 iPod으로 보냈습니다.}}",
   "leftOut": "{n, plural, other {#개는 공간이 부족했습니다. iPod이 만들 수 있는 것은 직접 만듭니다.}}",
   "clashing": "{n, plural, other {그림 #개는 iPod에 맡겼습니다. 다른 그림과 시작과 끝이 같아서 iPod이 헷갈리기 때문입니다.}}",
   "undecodable": "{n, plural, other {그림 #개를 읽지 못했습니다.}}",
   "eject": "꺼내면 iPod이 보관함을 업데이트한 뒤에 나타납니다.",
   "noPictures": "직접 추가한 노래 중 노래 안에도 옆에도 그림이 있는 것이 없습니다.",
   "allKnown": "iPod에 직접 추가한 모든 노래의 앨범 표지가 이미 있습니다.",
   "knownRest": "나머지는 iPod에 이미 있습니다.",
   "unreadable": "이 노래들의 그림을 읽지 못했습니다. 아무것도 쓰지 않았습니다.",
   "noRoom": "iPod에 앨범 표지를 넣을 공간이 없습니다. 공간을 확보한 다음 다시 시도하세요. 아무것도 쓰지 않았습니다.",
   "stopped": "중단했습니다. 아무것도 쓰지 않았습니다.",
   "needsRockWheel": "앨범 표지는 iPod의 RockWheel 폴더로 들어가므로, 먼저 RockWheel을 설치하세요.",
   "errors": {
    "older": "먼저 RockWheel을 업데이트하세요. 이 iPod의 버전은 컴퓨터에서 앨범 표지를 받지 않습니다. 아무것도 쓰지 않았습니다.",
    "read": "iPod의 노래를 읽지 못했습니다. 다시 연결한 다음 다시 시도하세요. 아무것도 쓰지 않았습니다.",
    "not_allowed": "macOS가 RockWheel의 iPod 읽기를 허용하지 않습니다: 시스템 설정 › 개인정보 보호 및 보안 › 파일 및 폴더 › RockWheel › 이동식 볼륨에서 허용하세요. 아무것도 쓰지 않았습니다.",
    "not_allowed_old": "macOS가 RockWheel의 iPod 읽기를 허용하지 않습니다: 시스템 환경설정 › 보안 및 개인 정보 보호 › 개인 정보 보호 › 파일 및 폴더 › RockWheel › 이동식 볼륨에서 허용하세요. 아무것도 쓰지 않았습니다.",
    "write": "앨범 표지를 iPod에 쓰지 못했습니다. 다시 연결한 다음 다시 시도하세요."
   }
  },
  "damaged": {
   "title": "손상된 파일",
   "none": "iPod이 손상된 파일을 발견하지 않았습니다.",
   "songs": "{n, plural, other {노래 #곡이 손상되었습니다.}}",
   "albums": "{n, plural, other {앨범 #개의 앨범 표지가 손상되었습니다.}}",
   "both": "{songs, plural, other {노래 #곡}}과 {albums, plural, other {앨범 #개의 앨범 표지}}가 손상되었습니다.",
   "pictures": "{n, plural, other {iPod이 그림 #개를 읽을 수 없습니다.}}",
   "review": "검토…",
   "under": {
    "mac": "RockWheel은 iPod이 연결될 때마다 쓰는 로그에서 손상된 파일을 찾습니다. 목록은 이 Mac에 남습니다.",
    "windows": "RockWheel은 iPod이 연결될 때마다 쓰는 로그에서 손상된 파일을 찾습니다. 목록은 이 PC에 남습니다.",
    "linux": "RockWheel은 iPod이 연결될 때마다 쓰는 로그에서 손상된 파일을 찾습니다. 목록은 이 컴퓨터에 남습니다."
   }
  },
  "language": {
   "title": "언어",
   "automatic": "자동: {language}"
  }
 },
 "logs": {
  "head": "iPod 로그 보내기",
  "sub": "RockWheel이 iPod의 이 파일들을 다운로드 폴더의 zip 하나에 담습니다. zip은 이메일이나 GitHub으로 직접 보내세요.",
  "what": {
   "health": "오류, 배터리, 잠자기, 프로세서 속도",
   "crash": "충돌과 멈춤",
   "accessory": "iPod과 자동차, 독 또는 리모컨 사이의 메시지",
   "drive": "디스크의 모델과 기능(일련번호 제외)",
   "older": "{name}의 이전 기록"
  },
  "tooBig": "1MB 초과, 제외됨",
  "kb": "{n}KB",
  "mb": "{n}MB",
  "about": "약 {size}",
  "hide": "노래 이름과 경로 제외",
  "named": "{n, plural, =0 {노래, 앨범 또는 파일 이름이 있는 줄이 없습니다.} =1 {1줄에 노래, 앨범 또는 파일 이름이 있습니다. 이름은 <song 1>, <album 1> 등으로 바뀝니다.} other {#줄에 노래, 앨범 또는 파일 이름이 있습니다. 이름은 <song 1>, <album 1> 등으로 바뀝니다.}}",
  "car": "iPod과 자동차 사이의 메시지에 있는 이름도 제외됩니다.",
  "githubHides": "GitHub로 보낼 때는 노래 이름과 경로를 항상 제외합니다.",
  "note": "무슨 일이 있었나요? (선택 사항)",
  "notePublic": "GitHub에서는 메모가 공개됩니다. 메모가 이슈의 제목과 본문이 됩니다.",
  "placeholder": "예: Cover Flow를 열었더니 iPod이 멈췄습니다.",
  "preview": "보낼 내용 보기",
  "legend": "강조된 단어는 이름을 대신합니다. 나머지는 iPod이 쓴 그대로입니다.",
  "legendRaw": "iPod이 쓴 그대로입니다.",
  "ways": "이메일은 RockWheel 제작자에게만 갑니다. GitHub 이슈와 그 안의 로그는 누구나 읽을 수 있습니다.",
  "cancel": "취소",
  "github": "GitHub 이슈 열기",
  "email": "이메일 만들기",
  "done": "완료",
  "reading": "iPod의 로그를 읽는 중…",
  "busy": "RockWheel이 iPod 작업을 마칠 때까지 기다린 다음 다시 시도하세요.",
  "readFailed": "iPod에서 로그를 읽을 수 없었습니다. 다시 연결한 다음 다시 시도하세요.",
  "none": "이 iPod에는 아직 로그가 없습니다.",
  "saveFailed": "다운로드 폴더에 zip을 저장할 수 없었습니다.",
  "saved": "{hidden, select, yes {{zip}이(가) 다운로드에 있습니다. 노래 이름과 경로는 제외했습니다.} other {{zip}이(가) 다운로드에 있습니다. 로그는 iPod이 쓴 그대로입니다.}}",
  "mail": {
   "head": "이메일이 준비되었습니다",
   "composed": {
    "mac": "Mail에 RockWheel 제작자에게 보내는 새 메시지가 있으며, zip과 메모가 들어 있습니다. 메시지를 확인한 다음 Mail에서 보내기를 클릭하세요.",
    "windows": "메일 프로그램에 RockWheel 제작자에게 보내는 새 메시지가 있으며, zip과 메모가 들어 있습니다. 메시지를 확인한 다음 보내세요."
   },
   "composedNote": "메일 프로그램에 RockWheel 제작자에게 보내는 새 메시지가 있으며, 메모가 들어 있습니다. 메시지를 확인한 다음 보내세요.",
   "ifMissing": "메시지에 zip이 없으면 다운로드 폴더에서 끌어다 넣으세요.",
   "dragIn": "다운로드 폴더에서 zip을 메시지로 끌어다 넣으세요.",
   "anyAccount": "어떤 이메일 계정에서든 zip을 {address}(으)로 보낼 수도 있습니다.",
   "noApp": "메일 프로그램이 열리지 않았습니다. 어떤 이메일 계정에서든 zip을 {address}(으)로 보내세요."
  },
  "issue": {
   "head": "GitHub에서 이슈를 마무리하세요",
   "opened": "브라우저에 새 이슈가 열려 있습니다. 메모, iPod 모델, 두 버전이 이미 채워져 있습니다.",
   "noBrowser": "브라우저가 열리지 않았습니다. {address}에서 이슈를 만든 다음 본문에 zip을 끌어다 넣으세요.",
   "steps": [
    "요청하면 GitHub에 로그인합니다.",
    "다운로드 폴더에서 이슈 본문으로 zip을 끌어다 넣습니다.",
    "Create를 클릭합니다."
   ],
   "publicHead": "이슈는 공개됩니다.",
   "public": "이슈와 로그는 누구나 읽을 수 있으므로, GitHub용에서는 노래 이름과 경로를 항상 제외합니다."
  }
 },
 "report": {
  "head": "iPod의 손상된 파일",
  "sub": "{since, select, none {파일을 고치면 iPod의 다음 보관함 업데이트 후에 이 목록에서 사라집니다.} other {{since} 이후 iPod이 찾은 파일입니다. 파일을 고치면 iPod의 다음 보관함 업데이트 후에 이 목록에서 사라집니다.}}",
  "synced": "동기화됨",
  "syncedSongs": "{n, plural, other {동기화된 노래 #곡}}",
  "how": "{how, select, before {소리가 나기 전에 멈춤} after {재생이 시작된 후 멈춤} other {태그를 읽을 수 없음}}",
  "now": "{now, select, gone {이후 삭제됨} other {이후 교체됨}}",
  "picture": "{p, select, folder {폴더의 그림} other {노래 안의 그림}}",
  "frozeFile": "{size} {format} 파일",
  "songs": "{n, plural, other {#곡}}",
  "songsNamed": "{n, plural, other {이름이 나온 #곡}}",
  "allOf": "{n, plural, =1 {폴더의 유일한 노래} other {폴더의 #곡 전부}}",
  "ofIts": "폴더의 {total, plural, other {#곡}} 중 {n}곡",
  "more": {
   "songs": "{n, plural, other {#곡 더 보기}}",
   "files": "{n, plural, other {파일 #개 더 보기}}",
   "albums": "{n, plural, other {앨범 #개 더 보기}}",
   "pictures": "{n, plural, other {그림 #개 더 보기}}"
  },
  "named": {
   "plays": "{n, plural, other {iPod은 한 번에 몇 곡만 이름을 알려 주므로, 실패한 재생 #회는 이름이 없습니다.}}",
   "albums": "{total, plural, =1 {iPod이 앨범 #개 중 {n}개의 이름을 알려 주었습니다. 한 번 다시 만들면 해결됩니다.} other {iPod이 앨범 #개 중 처음 {n}개의 이름을 알려 주었습니다. 한 번 다시 만들면 모두 해결됩니다.}}",
   "some": "{total, plural, other {iPod이 #개 중 {n}개의 이름을 알려 주었습니다. 한 번에 몇 개만 알려 줍니다. 이것들을 고치고 iPod을 추출하세요. iPod이 보관함을 업데이트한 후 다시 연결하면 다음 것들이 보입니다.}}",
   "list": "{total, plural, other {iPod의 목록에는 #개 중 {n}개의 이름이 있습니다. 이것들을 고치면 다음 보관함 업데이트에서 나머지가 목록에 나옵니다.}}"
  },
  "groups": {
   "left_out": {
    "title": "보관함에서 빠진 노래",
    "text": "{n, plural, =1 {iPod이 이 노래의 태그를 읽을 수 없어서 음악에 표시하지 않습니다. 이 노래는 동기화 없이 iPod에 복사되었습니다.} other {iPod이 이 노래들의 태그를 읽을 수 없어서 음악에 표시하지 않습니다. 이 노래들은 동기화 없이 iPod에 복사되었습니다.}}",
    "advice": "정상적인 사본으로 바꾸거나 파일을 삭제하세요. iPod은 다음 보관함 업데이트 때 다시 읽습니다."
   },
   "not_played": {
    "title": "재생되지 않은 노래",
    "text": "{n, plural, =1 {파일에 오류가 있어 iPod이 이 노래를 재생할 수 없었습니다.} other {파일에 오류가 있어 iPod이 이 노래들을 재생할 수 없었습니다.}}",
    "advice": {
     "mac": "{has, select, synced {이 Mac의 음악 앱에서 노래를 재생해 보세요. 거기서도 재생되지 않으면 노래 자체가 손상된 것이므로, 음악 앱에서 바꾼 다음 동기화하세요. 재생된다면 iPod의 로그를 보내 주세요.} sideloaded {정상적인 사본으로 바꾸거나 파일을 삭제하세요.} other {이 Mac의 음악 앱에서 동기화된 노래를 재생해 보세요. 거기서도 재생되지 않으면 노래 자체가 손상된 것이므로, 음악 앱에서 바꾼 다음 동기화하세요. 재생된다면 iPod의 로그를 보내 주세요. 직접 추가한 파일은 정상적인 사본으로 바꾸거나 삭제하세요.}}",
     "windows": "{has, select, synced {이 PC의 iTunes에서 노래를 재생해 보세요. 거기서도 재생되지 않으면 노래 자체가 손상된 것이므로, iTunes에서 바꾼 다음 동기화하세요. 재생된다면 iPod의 로그를 보내 주세요.} sideloaded {정상적인 사본으로 바꾸거나 파일을 삭제하세요.} other {이 PC의 iTunes에서 동기화된 노래를 재생해 보세요. 거기서도 재생되지 않으면 노래 자체가 손상된 것이므로, iTunes에서 바꾼 다음 동기화하세요. 재생된다면 iPod의 로그를 보내 주세요. 직접 추가한 파일은 정상적인 사본으로 바꾸거나 삭제하세요.}}",
     "linux": "{has, select, synced {동기화에 쓰는 앱에서 노래를 재생해 보세요. 거기서도 재생되지 않으면 노래 자체가 손상된 것이므로, 거기서 바꾼 다음 동기화하세요. 재생된다면 iPod의 로그를 보내 주세요.} sideloaded {정상적인 사본으로 바꾸거나 파일을 삭제하세요.} other {동기화에 쓰는 앱에서 동기화된 노래를 재생해 보세요. 거기서도 재생되지 않으면 노래 자체가 손상된 것이므로, 거기서 바꾼 다음 동기화하세요. 재생된다면 iPod의 로그를 보내 주세요. 직접 추가한 파일은 정상적인 사본으로 바꾸거나 삭제하세요.}}"
    }
   },
   "froze": {
    "title": "iPod이 멈춘 파일",
    "text": "{n, plural, =1 {iPod이 이 파일의 태그를 읽다가 멈추거나 재시동되었습니다. 이제 파일이 바뀔 때까지 보관함에서 뺍니다.} other {iPod이 이 파일들의 태그를 읽다가 멈추거나 재시동되었습니다. 이제 파일이 바뀔 때까지 보관함에서 뺍니다.}}",
    "advice": "정상적인 사본으로 바꾸거나 파일을 삭제하세요."
   },
   "noise": {
    "title": "동기화된 앨범 표지가 손상된 앨범",
    "text": "{n, plural, =1 {이 앨범을 위해 iPod에 동기화된 앨범 표지 일부가 손상되었습니다. iPod은 정상적인 다른 사본이 있으면 그것을 보여 주고, 없으면 앨범 표지를 보여 주지 않습니다.} other {이 앨범들을 위해 iPod에 동기화된 앨범 표지 일부가 손상되었습니다. iPod은 정상적인 다른 사본이 있으면 그것을 보여 주고, 없으면 앨범 표지를 보여 주지 않습니다.}}",
    "advice": "iPod에서 ‘동기화된 앨범 표지 다시 만들기’를 선택한 다음 동기화하세요. 그 동기화는 모든 앨범 표지를 다시 복사하므로 시간이 걸릴 수 있습니다."
   },
   "cant_show": {
    "title": "iPod이 표시할 수 없는 앨범 표지",
    "text": "{n, plural, =1 {직접 추가한 이 노래의 그림은 PNG나 프로그레시브 JPEG이며, iPod은 이런 그림을 표시할 수 없습니다.} other {직접 추가한 이 노래들의 그림은 PNG나 프로그레시브 JPEG이며, iPod은 이런 그림을 표시할 수 없습니다.}}",
    "advice": "RockWheel이 iPod에서 표시할 수 있는 사본을 만들 수 있습니다."
   },
   "pictures": {
    "title": "iPod이 읽을 수 없는 그림",
    "text": "{n, plural, =1 {직접 추가한 노래의 이 그림은 손상되었거나 iPod이 읽지 않는 형식입니다.} other {직접 추가한 노래들의 이 그림들은 손상되었거나 iPod이 읽지 않는 형식입니다.}}",
    "advice": "이미지 편집기에서 그림을 연 다음 JPEG로 다시 저장하세요."
   }
  },
  "unplugged": "{n, plural, =1 {컴퓨터가 iPod에 쓴 후 iPod을 추출하지 않고 1번 뽑았습니다. 아직 쓰는 중인 파일이 손상될 수 있으므로, 뽑기 전에 추출하세요.} other {컴퓨터가 iPod에 쓴 후 iPod을 추출하지 않고 #번 뽑았습니다. 아직 쓰는 중인 파일이 손상될 수 있으므로, 뽑기 전에 추출하세요.}}",
  "limits": "이 목록에는 iPod이 알아챈 것만 있습니다. MP3는 손상된 부분을 지나서도 계속 재생되며, iPod은 다른 손상된 노래를 재생할 때만 찾아냅니다."
 },
 "lastfm": {
  "send": "내 재생 기록을 Last.fm으로 보내기",
  "text": {
   "mac": "RockWheel이 있는 iPod을 연결하면 iPod에서 재생한 노래가 Last.fm 계정으로 갑니다. 켜져 있는 동안 RockWheel이 메뉴 막대에 아이콘을 표시합니다.",
   "windows": "RockWheel이 있는 iPod을 연결하면 iPod에서 재생한 노래가 Last.fm 계정으로 갑니다. 켜져 있는 동안 RockWheel이 알림 영역에 아이콘을 표시합니다."
  },
  "signingIn": "브라우저의 Last.fm 페이지에서 RockWheel을 허용한 다음 여기로 돌아오십시오.",
  "openPage": "페이지 다시 열기",
  "cancel": "취소",
  "signInFailed": "로그인하지 못했습니다: {error}",
  "failed": "보내지 못했습니다: {error}",
  "loginFailed": "로그인 시 시작을 바꾸지 못했습니다: {error}",
  "moveFirst": "먼저 RockWheel을 응용 프로그램 폴더로 옮기십시오: Last.fm 도우미는 로그인할 때 RockWheel이 있는 위치에서 시작됩니다.",
  "move": "응용 프로그램으로 이동",
  "moveFailed": "RockWheel을 옮기지 못했습니다: {error}",
  "moveDenied": "macOS가 RockWheel이 응용 프로그램 폴더의 사본을 바꾸도록 허용하지 않았습니다. RockWheel을 직접 그곳으로 드래그하거나 시스템 설정 › 개인정보 보호 및 보안 › 앱 관리에서 허용한 다음 다시 시도하십시오.",
  "moveNotYours": "응용 프로그램 폴더에 있는 RockWheel 사본은 다른 사용자나 macOS의 것이라 이 사본으로 바꿀 수 없습니다. RockWheel을 직접 그곳으로 드래그하세요. Finder가 암호를 물어봅니다.",
  "logKept": "iPod의 기록을 비우지 못해 다음에 재생 기록을 다시 확인합니다. 두 번 보내지는 것은 없습니다.",
  "signedIn": "{name}(으)로 로그인됨",
  "signOut": "Last.fm에서 로그아웃",
  "atLogin": "로그인 시 시작",
  "notify": "보낼 때마다 알려 주기",
  "notifyOff": "RockWheel Last.fm의 알림이 시스템 설정에서 꺼져 있습니다",
  "notifyOffOld": "RockWheel Last.fm의 알림이 시스템 환경설정에서 꺼져 있습니다",
  "notifyOpen": "알림 설정 열기",
  "notifyOpenOld": "알림 환경설정 열기",
  "stopped": "보내기가 멈췄습니다: 여기서 시작하거나 다시 로그인할 때까지 아무것도 보내지 않습니다.",
  "start": "시작",
  "signInAgain": "다시 로그인",
  "waitingPlays": "{n, plural, other {재생 기록 #개가 다음 보내기를 기다립니다.}}",
  "tooOld": "{n, plural, other {재생 기록 #개는 2주보다 오래되어 Last.fm이 받지 않습니다.}}",
  "ahead": "{n, plural, other {재생 기록 #개의 날짜가 이 컴퓨터의 시계보다 하루 넘게 앞서 있습니다: iPod의 시계가 틀렸던 것 같습니다.}}",
  "review": "보기…",
  "aheadSheet": {
   "head": "미래 날짜의 재생 기록",
   "text": "이 컴퓨터의 시계는 {now}({zone})입니다. iPod이 이 재생 기록을 하루 넘게 나중 날짜로 기록했기 때문에 Last.fm이 받지 않습니다: iPod의 기록에서 기다리고 있습니다.",
   "logged": "기록된 시각",
   "song": "노래",
   "setAside": "따로 두기",
   "keep": "계속 기다리기",
   "note": "따로 둔 기록은 보내지 않으며, 사본이 이 컴퓨터에 남습니다. 그런 다음 iPod의 시계를 맞추십시오.",
   "needsIpod": "따로 두려면 iPod을 연결하십시오."
  },
  "agent": {
   "waiting": "iPod을 기다리는 중",
   "sending": "Last.fm으로 재생 기록을 보내는 중…",
   "sent": "{n, plural, other {{when}에 #개 보냄}}",
   "nothing": "{when}: 새로 보낼 것이 없음",
   "allSent": "새 재생 기록 없음: 모두 이미 보냈습니다({when} 확인)",
   "when": "{day, select, today {오늘 {time}} yesterday {어제 {time}} other {{date} {time}}}",
   "notSignedIn": "RockWheel에서 Last.fm에 로그인하십시오",
   "signInAgain": "Last.fm이 다시 로그인하라고 요청합니다",
   "network": "Last.fm에 연결할 수 없음: 나중에 다시 시도",
   "dailyLimit": "Last.fm 일일 한도에 도달함: 나머지는 내일",
   "noApi": "이 빌드는 Last.fm으로 보낼 수 없음",
   "failed": "보내지 못함: RockWheel 참고",
   "sendNow": "지금 보내기",
   "open": "RockWheel 열기…",
   "atLogin": "로그인 시 시작",
   "quit": "종료",
   "notifySent": "{n, plural, other {Last.fm으로 재생 기록 #개를 보냈습니다}}",
   "notifySignIn": "Last.fm이 다시 로그인하라고 요청합니다: RockWheel을 여십시오",
   "notifyAllSent": "새 재생 기록 없음: 모두 이미 Last.fm으로 보냈습니다",
   "busy": "RockWheel이 iPod을 사용 중입니다: 1분 후에 다시 시도하십시오",
   "noIpod": "RockWheel이 있는 iPod이 연결되어 있지 않습니다",
   "unreadable": "iPod의 기록을 읽지 못했습니다: 잠시 후 다시 시도하십시오",
   "notAllowed": "macOS가 RockWheel Last.fm의 iPod 읽기를 허용하지 않습니다: 시스템 설정 › 개인정보 보호 및 보안 › 파일 및 폴더 › RockWheel Last.fm › 이동식 볼륨에서 허용하세요",
   "notAllowedOld": "macOS가 RockWheel Last.fm의 iPod 읽기를 허용하지 않습니다: 시스템 환경설정 › 보안 및 개인 정보 보호 › 개인 정보 보호 › 파일 및 폴더 › RockWheel Last.fm › 이동식 볼륨에서 허용하세요"
  }
 },
 "listenbrainz": {
  "send": "내 재생 기록을 ListenBrainz으로 보내기",
  "text": {
   "mac": "RockWheel이 있는 iPod을 연결하면 iPod에서 재생한 노래가 ListenBrainz 계정으로 갑니다. 켜져 있는 동안 RockWheel이 메뉴 막대에 아이콘을 표시합니다.",
   "windows": "RockWheel이 있는 iPod을 연결하면 iPod에서 재생한 노래가 ListenBrainz 계정으로 갑니다. 켜져 있는 동안 RockWheel이 알림 영역에 아이콘을 표시합니다.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "확인 중…",
  "cancel": "취소",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "로그인하지 못했습니다: {error}",
  "failed": "보내지 못했습니다: {error}",
  "signedIn": "{name}(으)로 로그인됨",
  "signedInAt": "{name}(으)로 로그인됨 ({by})",
  "signOut": "ListenBrainz에서 로그아웃",
  "sendNow": "지금 보내기",
  "sending": "ListenBrainz으로 재생 기록을 보내는 중…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "RockWheel 앱 {version}이(가) 나왔습니다",
  "button": "업데이트",
  "downloading": "업데이트 다운로드 중… {pct}%",
  "installing": "업데이트 설치 중…",
  "failed": "업데이트가 설치되지 않았습니다. RockWheel은 그대로입니다.",
  "busy": "진행 중인 작업을 마친 다음 업데이트를 누르세요.",
  "moveFirst": "먼저 RockWheel을 응용 프로그램 폴더로 옮기십시오: 지금 위치에서는 스스로 업데이트할 수 없습니다."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "앱 버전 {version}",
  "line": "{version} · {system}",
  "licence": "자유 소프트웨어입니다. GNU 일반 공중 사용 허가서 버전 3 이상에 따라 공유하고 수정할 수 있습니다. 소스 코드는 GPL 버전 2 이상을 따르며, 앱은 Apache License 2.0을 따르는 Tauri의 윈도우 라이브러리로 빌드되므로 앱 전체는 버전 3 이상을 따릅니다.",
  "network": "열 때 GitHub에 최신 RockWheel 릴리스와 이 앱의 최신 버전을 묻습니다. 그 릴리스의 파일만 다운로드하며, 업데이트를 선택하면 앱의 새 버전도 다운로드합니다. RockWheel 자체는 사용자, 이 컴퓨터, iPod에 대한 정보를 전송하지 않습니다. 로그 보내기를 선택하면 iPod의 로그를 zip으로 다운로드에 저장하고, 메모, iPod 모델, iPod의 RockWheel 버전과 이 앱의 버전, 이 컴퓨터의 운영 체제가 담긴 이메일이나 GitHub 이슈를 엽니다. 보내는 것은 사용자가 직접 합니다. ‘내 재생 기록을 Last.fm으로 보내기’가 켜져 있으면 iPod에서 재생한 노래가 Last.fm 계정으로 갑니다.",
  "close": "닫기"
 },
 "system": {
  "prompt_check": "RockWheel이 iPod이 어떤 펌웨어로 시작하는지 보기 위해 iPod의 디스크를 읽으려고 합니다.",
  "prompt_install": "RockWheel이 iPod의 디스크를 확인하고 RockWheel을 시작하도록 준비하려고 합니다.",
  "prompt_prepare": "RockWheel이 RockWheel을 시작하도록 iPod의 디스크를 준비하려고 합니다.",
  "prompt_convert": "RockWheel이 iPod 디스크를 지우고 Windows용으로 포맷한 다음 RockWheel을 시작하도록 준비하려고 합니다.",
  "prompt_admin_read": "RockWheel이 iPod의 디스크를 직접 읽으려고 합니다.",
  "prompt_admin_prepare": "RockWheel이 RockWheel을 시작하도록 iPod의 디스크를 준비하려고 합니다.",
  "prompt_admin_convert": "RockWheel이 iPod 디스크를 지우고 Windows용으로 포맷하려고 합니다.",
  "picker_title": "RockWheel 릴리스 폴더나 rockbox.zip이 있는 빌드 폴더를 선택하세요",
  "aside_title": ".rockbox 폴더의 이름을 바꿀까요?",
  "aside_text": "이 iPod의 .rockbox 폴더는 RockWheel의 것이 아닙니다. 이름이 .rockbox-old-와 오늘 날짜로 바뀌고 iPod에 그대로 남습니다. 그 설정과 데이터베이스는 RockWheel로 옮겨지지 않습니다.",
  "aside_rename": "이름 변경 후 설치",
  "aside_cancel": "취소",
  "plist_apple_events": "RockWheel이 iPod에 표시하기 위해 음악 앱에서 플레이리스트 폴더를 읽습니다.",
  "plist_removable_volumes": "RockWheel이 iPod에 있는 펌웨어 버전을 읽습니다.",
  "menu_about": "RockWheel에 관하여",
  "menu_services": "서비스",
  "menu_hide": "RockWheel 가리기",
  "menu_hide_others": "기타 가리기",
  "menu_show_all": "모두 보기",
  "menu_quit": "RockWheel 종료",
  "menu_file": "파일",
  "menu_close_window": "윈도우 닫기",
  "menu_edit": "편집",
  "menu_undo": "실행 취소",
  "menu_redo": "실행 복귀",
  "menu_cut": "오려두기",
  "menu_copy": "복사하기",
  "menu_paste": "붙여넣기",
  "menu_select_all": "전체 선택",
  "menu_view": "보기",
  "menu_fullscreen": "전체 화면 시작",
  "menu_window": "윈도우",
  "menu_minimize": "최소화",
  "menu_zoom": "확대/축소",
  "menu_help": "도움말",
  "menu_send_logs": "iPod 로그 보내기…",
  "prompt_remove": "RockWheel이 iPod 디스크에서 자체 부트로더를 제거하려고 합니다."
 },
 "eject": {
  "button": "iPod 추출",
  "label": "iPod 추출",
  "ejecting": {
   "mac": "추출 중…",
   "windows": "안전하게 제거하는 중…"
  },
  "head": {
   "mac": "iPod이 추출되었습니다",
   "windows": "iPod을 안전하게 제거했습니다"
  },
  "text": "이제 분리해도 됩니다. RockWheel은 시작할 때 진행 막대가 움직이는 동안 보관함을 업데이트합니다.",
  "textPlain": "이제 분리해도 됩니다.",
  "busy": {
   "mac": "{pid, select, none {{by}에서 iPod을 사용 중이라 추출하지 못했습니다. 종료하거나 잠시 기다린 후 다시 시도하세요.} other {{by} (PID {pid})에서 iPod을 사용 중이라 추출하지 못했습니다. 종료하거나 잠시 기다린 후 다시 시도하세요.}}",
   "windows": "{pid, select, none {{by}에서 iPod을 사용 중이라 안전하게 제거하지 못했습니다. 종료하거나 잠시 기다린 후 다시 시도하세요.} other {{by} (PID {pid})에서 iPod을 사용 중이라 안전하게 제거하지 못했습니다. 종료하거나 잠시 기다린 후 다시 시도하세요.}}"
  },
  "busyUnknown": {
   "mac": "무언가가 iPod을 사용 중이라 추출하지 못했습니다. iPod에서 열려 있는 윈도우를 모두 닫고 잠시 기다린 후 다시 시도하세요.",
   "windows": "무언가가 iPod을 사용 중이라 안전하게 제거하지 못했습니다. iPod에서 열려 있는 윈도우를 모두 닫고 잠시 기다린 후 다시 시도하세요."
  },
  "failed": {
   "mac": "iPod을 추출할 수 없습니다: {error}",
   "windows": "iPod을 안전하게 제거할 수 없습니다: {error}"
  }
 },
 "digitGroup": "1,234 12,345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel에는 Windows 포맷(FAT32)이 필요합니다. 이 포맷으로 바꾸면 iPod의 모든 것이 지워집니다. RockWheel이 설치되면 iTunes와 동기화하여 음악을 되돌릴 수 있습니다.",
  "linux": "RockWheel에는 Windows 포맷(FAT32)이 필요합니다. 이 포맷으로 바꾸면 iPod의 모든 것이 지워집니다. RockWheel이 설치되면 Mac의 Finder나 PC의 iTunes와 동기화하여 음악을 되돌릴 수 있습니다."
 },
 "misplacedHead": "이 iPod의 음악 볼륨이 iPod classic에 필요한 위치에 있지 않습니다",
 "misplacedText": "RockWheel은 Apple이 볼륨을 두는 위치에서만 시작됩니다. 그 위치에서 다시 포맷하면 iPod의 모든 것이 지워집니다.",
 "diskModeHead": "먼저 iPod을 Apple 디스크 모드로 시작하세요",
 "diskModeText": "iPod을 끄세요(Play를 길게 누르기). 다시 켜고 디스크 모드 화면이 나타날 때까지 즉시 가운데 버튼과 Play를 길게 누르세요. 그런 다음 연결하세요.",
 "unfinishedHead": "iPod의 Windows 포맷 전환이 끝나지 않았습니다",
 "unfinishedText": "RockWheel이 다시 할 수 있으며, 이때 iPod이 지워집니다. Windows에서 포맷하지 마세요.",
 "versionAsk": {
  "head": "RockWheel이 이 iPod에 있는 Apple 소프트웨어를 읽을 수 없었습니다",
  "text": "iPod에서 설정 › 정보를 여세요. 버전 줄에 {needs}이(가) 표시되어야 합니다.",
  "yes": "{needs}(으)로 표시됨"
 },
 "bootloaderReplace": "RockWheel 부트로더는 Rockbox 부트로더를 대신합니다. 조용히 시작되며, Hold를 켜면 Apple 소프트웨어가 시작됩니다.",
 "bootloaderReplaceLater": "iPod에 Rockbox 부트로더가 있으면, 파일을 복사한 뒤 ‘부트로더 다시 설치…’를 선택할 때까지 그대로 남습니다. RockWheel 부트로더는 조용히 시작되며, Hold를 켜면 Apple 소프트웨어가 시작됩니다.",
 "reinstall": {
  "button": "부트로더 다시 설치…"
 },
 "remove": {
  "button": "RockWheel 제거…",
  "head": "이 iPod에서 RockWheel을 제거할까요?",
  "text": {
   "mac": "iPod이 다시 Apple 소프트웨어를 시작합니다. 음악은 그대로 남습니다. RockWheel 폴더도 남으니, 원하면 Finder에서 삭제하세요.",
   "windows": "iPod이 다시 Apple 소프트웨어를 시작합니다. 음악은 그대로 남습니다. RockWheel 폴더도 남으니, 원하면 파일 탐색기에서 삭제하세요.",
   "linux": "iPod이 다시 Apple 소프트웨어를 시작합니다. 음악은 그대로 남습니다. RockWheel 폴더도 남으니, 원하면 파일 관리자에서 삭제하세요."
  },
  "go": "제거",
  "done": "RockWheel이 제거되었습니다",
  "doneText": "이제부터 iPod은 Apple 소프트웨어를 시작합니다. 음악은 그대로 있습니다."
 },
 "dfu": {
  "head": "iPod을 업데이트 모드로 전환하세요",
  "why": "RockWheel 부트로더가 Apple 소프트웨어 옆, iPod 자체 메모리에 들어갑니다.",
  "whyRemove": "RockWheel 부트로더가 iPod 자체 메모리에서 빠지고, Apple 소프트웨어가 예전처럼 시작됩니다.",
  "steps": [
   "iPod을 연결해 두세요.",
   "Hold 스위치를 켰다가 끄세요.",
   "Menu와 가운데 버튼을 길게 누르세요. 약 6초 후 iPod이 다시 시작됩니다.",
   "화면이 검게 유지될 때까지 약 8초 더 누르고 있다가 손을 떼세요."
  ],
  "waiting": "업데이트 모드의 iPod을 기다리는 중…",
  "release": "버튼에서 손을 떼세요.",
  "sending": "RockWheel 부트로더를 보내는 중",
  "sendingRemove": "RockWheel 부트로더를 빼는 중",
  "listen": "짧고 높은 비프음이 한 번, 이어서 낮은 음과 높은 음의 비프음이 두 번 들리고 iPod이 다시 시작됩니다.",
  "restarting": "iPod이 다시 시작하는 중입니다",
  "done": "RockWheel 부트로더가 설치되었습니다",
  "linuxAsk": "이 컴퓨터를 다시 시작할 때까지 RockWheel이 iPod의 업데이트 모드를 사용할 수 있도록 시스템이 암호를 한 번 묻습니다.",
  "refused": "iPod이 부트로더를 받지 않았으며 예전처럼 시작됩니다. 낮은 음이 한 번 들렸나요, 두 번 들렸나요?",
  "oneTone": "한 번",
  "twoTones": "두 번",
  "refusedOne": "아무것도 변경되지 않았습니다. iPod이 다시 시작될 때까지 Menu와 가운데 버튼을 길게 누른 다음 다시 시도하세요.",
  "refusedTwo": "iPod 메모리에 들어갈 공간이 없습니다. 로그를 보내 주세요. 아무것도 변경되지 않았습니다.",
  "outcomes": {
   "taken_over": {
    "mac": "Mac이 먼저 iPod을 가져갔습니다. iPod이 업데이트 모드에 들어가고 잠시 후 macOS가 Apple 복구 소프트웨어를 iPod에 로드하며, 그러면 RockWheel이 iPod을 사용할 수 없습니다. 아무것도 변경되지 않았습니다. iPod이 다시 시작될 때까지 Menu와 가운데 버튼을 길게 누른 다음 다시 시도하세요.",
    "windows": "PC가 먼저 iPod을 가져갔습니다. iPod이 업데이트 모드에 들어가고 잠시 후 Windows가 Apple 복구 소프트웨어를 iPod에 로드하며, 그러면 RockWheel이 iPod을 사용할 수 없습니다. 아무것도 변경되지 않았습니다. iPod이 다시 시작될 때까지 Menu와 가운데 버튼을 길게 누른 다음 다시 시도하세요."
   },
   "not_sent": "부트로더가 iPod에 전달되지 않았습니다. 아무것도 변경되지 않았습니다. iPod이 다시 시작될 때까지 Menu와 가운데 버튼을 길게 누른 다음 다시 시도하세요.",
   "damaged": "iPod의 시동 메모리가 손상되었을 수 있습니다. Finder나 iTunes에서 복원하세요. 복원하면 iPod이 지워집니다. 음악은 동기화로 돌아옵니다.",
   "no_return": "iPod이 돌아오지 않았습니다. 화면에 RockWheel이 보이면 부트로더가 설치된 것입니다. iPod에서 동기화를 선택하거나 설정 › 연결 › USB를 동기화로 설정하세요.",
   "no_device": "iPod이 업데이트 모드로 나타나지 않았습니다. 단계를 다시 따라 해 보세요.",
   "driver_missing": "Windows에 iPod 업데이트 모드용 드라이버가 없습니다. Apple 웹사이트에서 iTunes를 설치한 다음 다시 시도하세요.",
   "permission": "RockWheel이 iPod의 업데이트 모드를 사용하도록 허용되지 않았습니다.",
   "several_devices": "업데이트 모드인 기기가 둘 이상입니다. 이 iPod만 연결해 둔 다음 다시 시도하세요.",
   "other_ipod": "다른 iPod이 연결되어 있어 아무것도 보내지 않았습니다. 이 iPod만 연결해 둔 다음 다시 시도하세요.",
   "wrong_image": "이 파일의 부트로더는 이 RockWheel이 보내는 것이 아닙니다. 아무것도 변경되지 않았습니다."
  }
 }
});
