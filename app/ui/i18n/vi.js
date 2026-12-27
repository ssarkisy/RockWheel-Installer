// RockWheel's window in vi: its catalog (i18n.js explains the format).
// The object given to I18N.add is strict JSON: the tests read it as such.
"use strict";
I18N.add("vi", {
 "checkButton": "Kiểm tra iPod",
 "checking": "Đang kiểm tra…",
 "fromFolder": "Cài đặt từ thư mục…",
 "footChecks": "Kiểm tra phiên bản mới khi mở",
 "about": "Giới thiệu",
 "sendLogs": "Gửi nhật ký…",
 "showIn": {
  "mac": "Hiển thị trong Finder",
  "windows": "Hiển thị trong File Explorer",
  "linux": "Hiển thị trong thư mục"
 },
 "download": "Tải về {mb} MB",
 "searching": "Đang tìm iPod của bạn…",
 "connectHead": "Kết nối iPod của bạn",
 "connectText": {
  "mac": "Kết nối iPod bằng cáp của nó. Với firmware gốc, iPod sẽ xuất hiện trong Finder; nếu không, trước tiên hãy bật dùng làm ổ đĩa cho iPod trong Finder.",
  "windows": "Kết nối iPod bằng cáp của nó. Với firmware gốc, iPod sẽ xuất hiện trong Trình khám phá Tệp; nếu không, trước tiên hãy bật “Cho phép sử dụng ổ đĩa” cho iPod trong iTunes.",
  "linux": "Kết nối bằng cáp của nó. Với firmware gốc, iPod sẽ hiện trong trình quản lý tệp; nếu không, trước hết hãy bật chế độ dùng làm ổ đĩa trong Finder trên máy Mac hoặc iTunes trên PC."
 },
 "moreHead": "Có nhiều hơn một iPod được kết nối",
 "moreText": "{n, plural, other {Có # iPod được kết nối. Chỉ giữ lại iPod bạn muốn cài đặt.}}",
 "macHead": {
  "mac": "iPod này được định dạng cho Mac",
  "windows": "iPod này chưa được định dạng cho Windows"
 },
 "macText": {
  "mac": "RockWheel cần định dạng Windows (FAT32). Việc đổi sẽ xóa mọi thứ trên iPod; khi RockWheel đã được cài, đồng bộ với Finder sẽ mang nhạc của bạn trở lại.",
  "windows": "RockWheel cần định dạng Windows (FAT32). Hãy khôi phục iPod trong iTunes trên PC này: iPod sẽ có FAT32 và bị xóa. Hãy đồng bộ trước, sau đó cài đặt RockWheel.",
  "linux": "RockWheel cần định dạng Windows (FAT32), và trên Linux ứng dụng này chưa đổi được định dạng. Hãy khôi phục iPod trong iTunes trên PC chạy Windows (việc này định dạng nó thành FAT32 và xóa nó), hoặc đổi định dạng bằng RockWheel trên máy Mac. Sau đó cài RockWheel."
 },
 "eraseHint": "Không có gì bị xóa cho đến khi bạn gõ ERASE ở màn hình tiếp theo.",
 "erase": {
  "head": "Xóa iPod này để dùng RockWheel?",
  "text": "{name, select, none {Đổi iPod sang định dạng Windows (FAT32) sẽ xóa mọi thứ trên đó: nhạc, ảnh, podcast và mọi tệp bạn lưu trên đó.} other {Đổi “{name}” sang định dạng Windows (FAT32) sẽ xóa mọi thứ trên đó: nhạc, ảnh, podcast và mọi tệp bạn lưu trên đó.}}",
  "steps": {
   "mac": [
    "Hãy đồng bộ với Finder trước: chỉ như vậy số lần phát và xếp hạng từ lần đồng bộ trước mới đến được máy Mac.",
    "Khi RockWheel đã được cài, hãy đồng bộ lại: nhạc sẽ trở lại từ máy Mac. Ảnh và tệp chỉ có trên iPod thì không."
   ],
   "windows": [
    "Trước tiên hãy đồng bộ nó với iTunes: lượt phát và xếp hạng từ lần đồng bộ cuối chỉ đến được PC của bạn theo cách đó.",
    "Khi RockWheel đã được cài, hãy đồng bộ lại: nhạc sẽ trở lại từ PC của bạn. Ảnh và tệp chỉ có trên iPod thì không."
   ],
   "linux": [
    "Trước tiên hãy đồng bộ nó với Finder hoặc iTunes, trên máy tính mà nó đồng bộ: lượt phát và xếp hạng từ lần đồng bộ cuối chỉ đến được máy tính đó theo cách này.",
    "Khi RockWheel đã được cài, hãy đồng bộ lại ở đó: nhạc sẽ trở lại. Ảnh và tệp chỉ có trên iPod thì không."
   ]
  },
  "stays": "{model, select, photo {Phần mềm của Apple vẫn ở trên iPod photo, bên cạnh RockWheel.} classic {Phần mềm của Apple vẫn ở trên iPod classic, bên cạnh RockWheel.} other {Phần mềm của Apple vẫn ở trên iPod Video, bên cạnh RockWheel.}}",
  "label": "Gõ ERASE để xác nhận",
  "note": {
   "mac": "macOS hỏi mật khẩu trước khi xóa bất cứ thứ gì. Hãy giữ iPod được kết nối cho đến khi RockWheel báo đã xong.",
   "windows": "Windows hỏi quyền trước khi xóa bất cứ thứ gì. Hãy giữ iPod được kết nối cho đến khi RockWheel báo đã xong.",
   "linux": "Hệ thống hỏi mật khẩu trước khi xóa bất cứ thứ gì. Hãy giữ iPod được kết nối cho đến khi RockWheel báo đã xong."
  },
  "cancel": "Hủy",
  "button": "Xóa và cài"
 },
 "noVolumeHead": "Không thấy ổ nhạc của iPod",
 "noVolumeText": {
  "mac": "Mac thấy iPod nhưng chưa gắn ổ nhạc của nó. Hãy chờ một chút, hoặc rút ra rồi kết nối lại. Nếu vẫn không thấy, chẳng hạn sau một lần xóa chưa xong, hãy khôi phục iPod trong Finder: chọn iPod rồi bấm Khôi phục iPod.",
  "windows": "Windows thấy iPod nhưng chưa gán ký tự ổ đĩa. Có thể iPod được định dạng cho Mac: “Kiểm tra iPod” sẽ cho biết.",
  "linux": "Linux thấy iPod nhưng chưa gắn ổ nhạc của nó. Hãy mở iPod trong trình quản lý tệp, hoặc rút ra rồi kết nối lại."
 },
 "cantReadText": {
  "mac": "RockWheel không được phép đọc iPod. Hãy cho phép trong Cài đặt hệ thống › Quyền riêng tư & Bảo mật › Tệp và thư mục › Ổ đĩa di động.",
  "windows": "RockWheel không đọc được ổ đĩa của iPod.",
  "linux": "RockWheel không đọc được ổ đĩa của iPod."
 },
 "classicRemountText": {
  "mac": "Ổ nhạc của iPod đang được gắn theo cách RockWheel không dùng được. RockWheel sẽ gắn lại khi bạn bắt đầu.",
  "windows": "Ổ nhạc của iPod đang được gắn theo cách RockWheel không dùng được. RockWheel sẽ gắn lại khi bạn bắt đầu.",
  "linux": "Ổ nhạc của iPod đang được gắn theo cách RockWheel không dùng được. RockWheel sẽ gắn lại khi bạn bắt đầu; Linux có thể hỏi mật khẩu của bạn."
 },
 "deviceName": "iPod",
 "deviceMeta": "{free, select, none {{size}} other {{size} · trống {free}}}",
 "gb": "{n} GB",
 "noDevice": "Không có iPod",
 "onYourIpod": "Trên iPod của bạn",
 "latest": "Mới nhất",
 "available": "Có sẵn",
 "kindRockWheel": "RockWheel",
 "kindRockbox": "Rockbox",
 "kindStock": "Chỉ có firmware gốc",
 "kindDev": "Bản phát triển",
 "kindUnfinished": "Cập nhật chưa xong",
 "kindOther": "Firmware cho máy nghe nhạc khác ({target})",
 "noRockWheel": "Không có",
 "versionUnknown": "Không rõ",
 "latestUnknown": "—",
 "latestOffline": "Không kiểm tra được",
 "latestChecking": "Đang kiểm tra…",
 "noRelease": {
  "offline": "Máy tính này đang ngoại tuyến nên không tải về được RockWheel. Hãy kiểm tra kết nối Internet rồi thử lại.",
  "unreachable": "Không kết nối được với GitHub nên không tải về được RockWheel. Hãy kiểm tra kết nối Internet rồi thử lại.",
  "answered": "GitHub trả về lỗi (HTTP {status}) nên không tải về được RockWheel. Hãy thử lại sau."
 },
 "offers": {
  "install": "Có thể cài đặt RockWheel {to}. Nhạc của bạn vẫn ở trên iPod, firmware gốc cũng vậy.",
  "rockbox": "Rockbox. Cài đặt của nó sẽ được giữ trong thư mục tên .rockbox-old.",
  "update": "Có bản cập nhật {from} → {to}. Cài đặt, thư viện và số lần phát của bạn vẫn giữ nguyên.",
  "up_to_date": "iPod đang có phiên bản mới nhất, {version}.",
  "newer": "{version} mới hơn phiên bản phát hành mới nhất, {latest}.",
  "development_build": "Một bản phát triển: tự nó sẽ không được đề xuất phiên bản nào.",
  "unknown_version": "RockWheel, nhưng không đọc được phiên bản.",
  "no_release": "",
  "not_supported": "iPod này không được hỗ trợ: RockWheel chạy trên iPod Video (thế hệ 5 và 5.5) và iPod photo.",
  "no_build": "Phiên bản mới nhất, {version}, không có RockWheel cho iPod này.",
  "finish": "Cập nhật lên {to} chưa xong. Cho đến khi xong, iPod khởi động phiên bản trước."
 },
 "go": {
  "install": "Cài đặt RockWheel {to}",
  "update": "Cập nhật lên {to}",
  "reinstall": "Cài lại {version}",
  "finish": "Hoàn tất cập nhật lên {to}",
  "erase": "Xóa và cài RockWheel…",
  "remount": "Gắn lại và tiếp tục"
 },
 "passwordNote": {
  "mac": "macOS sẽ hỏi mật khẩu của bạn để đọc ổ đĩa của iPod. “Kiểm tra iPod” không ghi gì cả.",
  "windows": "Windows sẽ hỏi quyền của bạn để đọc ổ đĩa của iPod. “Kiểm tra iPod” không ghi gì cả.",
  "linux": "Hệ thống sẽ hỏi mật khẩu của bạn để mở ổ đĩa của iPod. “Kiểm tra iPod” không ghi gì cả."
 },
 "goNote": {
  "mac": "macOS sẽ hỏi mật khẩu của bạn một lần, để kiểm tra ổ đĩa của iPod.",
  "windows": "Windows sẽ hỏi quyền của bạn một lần, để kiểm tra ổ đĩa của iPod.",
  "linux": "Hệ thống sẽ hỏi mật khẩu của bạn để mở ổ đĩa của iPod."
 },
 "cancelledNote": {
  "mac": "Đã hủy. Không có gì thay đổi.",
  "windows": "Đã hủy. Không có gì thay đổi.",
  "linux": "Đã hủy. Không có gì thay đổi. Nếu bạn chưa đặt mật khẩu cho tài khoản này, như trên một Steam Deck mới, hãy mở Konsole rồi gõ passwd."
 },
 "resultHead": "Kết quả kiểm tra",
 "resultRaw": "Báo cáo đầy đủ",
 "cancelled": {
  "mac": "Đã hủy kiểm tra. Không đọc gì cả.",
  "windows": "Đã hủy kiểm tra. Không đọc gì cả.",
  "linux": "Đã hủy kiểm tra. Không đọc gì cả. Nếu bạn chưa đặt mật khẩu cho tài khoản này, như trên một Steam Deck mới, hãy mở Konsole rồi gõ passwd."
 },
 "failed": "Kiểm tra không thành công: {error}",
 "rows": {
  "model": "Kiểu máy",
  "format": "Định dạng",
  "bootloader": "Trình khởi động",
  "partition": "Phân vùng firmware",
  "sector": "Kích thước sector",
  "osos": "Ảnh firmware chính",
  "next": "Ảnh tiếp theo",
  "gap": "Chỗ trống sau trình khởi động",
  "maxBoot": "Trình khởi động lớn nhất vừa chỗ",
  "method": "Đọc qua",
  "patcherError": "ipodpatcher",
  "directError": "Đọc trực tiếp",
  "refused": "Bị từ chối"
 },
 "modelVideo": "iPod Video",
 "modelPhoto": "iPod photo",
 "modelOther": "iPod khác (kiểu máy {number})",
 "formatWin": "Windows (FAT32), “winpod”",
 "formatMac": "Mac (HFS+), “macpod”",
 "bootloaderYes": "{name, select, none {Đã cài, {n, plural, other {# byte}}} other {Đã cài, {n, plural, other {# byte}} ({name})}}",
 "bootloaderNo": "Chưa cài",
 "bootloaderUnknown": "Không rõ: không đọc được ổ đĩa",
 "bytes": "{n, plural, other {# byte}}",
 "osos": "tại {offset}, dài {length}, trình khởi động tại +{entry}",
 "methods": {
  "authopen": "authopen của macOS",
  "direct": "đọc trực tiếp",
  "helper": "chương trình trợ giúp",
  "classic": "tệp riêng của iPod"
 },
 "run": {
  "headUpdate": "Đang cập nhật lên {version}",
  "headFinish": "Đang hoàn tất cập nhật lên {version}",
  "headFolder": "Đang cài đặt từ thư mục",
  "sub": "Hãy giữ iPod được kết nối.",
  "files": {
   "now": "Đang tải về {version}",
   "nowFolder": "Đang kiểm tra các tệp",
   "done": "Đã tải về và kiểm tra",
   "doneFolder": "Đã kiểm tra các tệp"
  },
  "ipod": {
   "now": "Đang kiểm tra iPod",
   "nowNote": {
    "mac": "macOS đang hỏi mật khẩu của bạn",
    "windows": "Windows đang hỏi quyền",
    "linux": "Hệ thống đang hỏi mật khẩu của bạn"
   },
   "done": "Đã kiểm tra iPod",
   "doneNote": "{model, select, photo {iPod photo, sẵn sàng để cập nhật} classic {iPod classic, sẵn sàng để cập nhật} other {iPod Video, sẵn sàng để cập nhật}}",
   "doneNoteFirst": "{model, select, photo {iPod photo, sẵn sàng cho RockWheel} classic {iPod classic, sẵn sàng cho RockWheel} other {iPod Video, sẵn sàng cho RockWheel}}"
  },
  "erase": {
   "now": "Đang xóa iPod và định dạng cho Windows",
   "nowNote": "Đừng rút iPod",
   "done": "Đã xóa và định dạng cho Windows",
   "checked": "{model, select, photo {iPod photo, định dạng cho Mac} classic {iPod classic, sẵn sàng để định dạng} other {iPod Video, định dạng cho Mac}}"
  },
  "prepare": {
   "now": "Đang chuẩn bị iPod để khởi động RockWheel",
   "nowNote": {
    "mac": "",
    "windows": "Windows lại hỏi quyền"
   },
   "done": "iPod đã sẵn sàng khởi động RockWheel",
   "doneNote": "Firmware riêng của iPod cũng được giữ lại"
  },
  "copy": "Đang sao chép RockWheel {version}",
  "check": "Đang kiểm tra bản sao",
  "eject": {
   "mac": "Đang đẩy ra",
   "windows": "Đang tháo an toàn"
  },
  "filesOf": "{total, plural, other {{done} / # tệp}}",
  "mbOf": "{done} / {total} MB",
  "stop": "Dừng",
  "stopping": "Sẽ dừng sau tệp này…"
 },
 "done": {
  "head": "RockWheel {version} đã có trên iPod của bạn",
  "ejected": {
   "mac": "iPod đã được đẩy ra.",
   "windows": "iPod đã được tháo an toàn."
  },
  "next": "Rút iPod ra. iPod sẽ tự khởi động lại vào {version}.",
  "firstSteps": {
   "mac": [
    "Rút iPod ra. Nếu iPod không tự khởi động lại, hãy giữ Menu và nút giữa cho đến khi nó khởi động lại.",
    "Kết nối lại. iPod xuất hiện trong Finder như một iPod: hãy đồng bộ nhạc từ đó. Đừng chọn Khôi phục trong Finder: việc đó xóa iPod và gỡ RockWheel.",
    "Rút iPod ra. Thư viện được nạp trong khi thanh tiến trình chạy."
   ],
   "windows": [
    "Rút iPod ra. Nếu iPod không tự khởi động lại, hãy giữ Menu và nút giữa cho đến khi nó khởi động lại.",
    "Kết nối lại. iPod xuất hiện trong iTunes như một iPod: hãy đồng bộ nhạc từ đó. Đừng chọn Khôi phục trong iTunes: việc đó xóa iPod và gỡ RockWheel.",
    "Rút iPod ra. Thư viện được nạp trong khi thanh tiến trình chạy."
   ],
   "linux": [
    "Rút iPod ra. Nếu iPod không tự khởi động lại, hãy giữ Menu và nút giữa cho đến khi nó khởi động lại.",
    "Kết nối lại. Đồng bộ nhạc bằng Finder trên máy Mac hoặc iTunes trên PC, hoặc chép bài hát vào iPod trong trình quản lý tệp: iPod sẽ thêm chúng vào thư viện. Đừng khôi phục nó: việc đó xóa iPod và gỡ RockWheel.",
    "Rút iPod ra. Thư viện được nạp trong khi thanh tiến trình chạy."
   ]
  },
  "convertedStep": "Kết nối lại. iPod xuất hiện trong Finder như một iPod: hãy đồng bộ ở đó, và nhạc của bạn sẽ trở lại từ máy Mac. Đừng chọn Khôi phục trong Finder: việc đó xóa iPod và gỡ RockWheel.",
  "firstNote": "{model, select, photo {Để khởi động firmware gốc thay vào đó, hãy bật công tắc Hold khi máy đang khởi động.} classic {Để khởi động phần mềm của Apple thay vào đó, hãy bật công tắc Hold khi máy đang khởi động.} other {Để khởi động firmware gốc thay vào đó, chẳng hạn để xem video, hãy bật công tắc Hold khi máy đang khởi động.}}",
  "rewritten": "{n, plural, other {# tệp đã được ghi hai lần: bản sao đầu tiên đọc lại không giống.}}",
  "gamesMissing": "Các tệp này không có trò chơi bổ sung, nên các trò chơi được giữ nguyên.",
  "button": "Xong",
  "classicNote": {
   "mac": "Đừng chọn Cập nhật hay Khôi phục trong Finder: Cập nhật sẽ gỡ trình khởi động của RockWheel, và Khôi phục sẽ xóa iPod.",
   "windows": "Đừng chọn Cập nhật hay Khôi phục trong iTunes: Cập nhật sẽ gỡ trình khởi động của RockWheel, và Khôi phục sẽ xóa iPod.",
   "linux": "Đừng chọn Cập nhật hay Khôi phục trong Finder hoặc iTunes: Cập nhật sẽ gỡ trình khởi động của RockWheel, và Khôi phục sẽ xóa iPod."
  },
  "bootloaderOffered": "Trình khởi động của iPod này có thể chưa phải của RockWheel: “Cài lại trình khởi động…” đưa nó vào qua chế độ cập nhật của iPod.",
  "bootloaderIfApple": "Rút iPod ra. Các tệp của nó đã được cập nhật. Nếu sau đó nó khởi động phần mềm của Apple, “Cài lại trình khởi động…” sẽ đưa trình khởi động của RockWheel vào.",
  "rockboxBootloaderStays": "Rút iPod ra. Các tệp của nó đã được cập nhật, và trình khởi động của Rockbox, nếu có, sẽ khởi động chúng. “Cài lại trình khởi động…” sẽ thay nó bằng trình của RockWheel, và cũng đưa trình đó vào nếu thay vào đó phần mềm của Apple khởi động.",
  "descriptionUnread": {
   "mac": "Finder sẽ hiển thị iPod này là một mẫu 120 GB: lần này RockWheel không đọc được cách iPod tự mô tả. Để sửa, hãy kết nối lại nó ở chế độ ổ đĩa của Apple và chạy RockWheel.",
   "windows": "iTunes sẽ hiển thị iPod này là một mẫu 120 GB: lần này RockWheel không đọc được cách iPod tự mô tả. Để sửa, hãy kết nối lại nó ở chế độ ổ đĩa của Apple, chạy RockWheel và cho phép khi Windows hỏi.",
   "linux": "Finder và iTunes sẽ hiển thị iPod này là một mẫu 120 GB: lần này RockWheel không đọc được cách iPod tự mô tả. Để sửa, hãy kết nối lại nó ở chế độ ổ đĩa của Apple, chạy RockWheel và nhập mật khẩu khi được hỏi."
  },
  "descriptionUnsaved": {
   "mac": "Finder sẽ hiển thị iPod này là một mẫu 120 GB: RockWheel không lưu được cách iPod tự mô tả.",
   "windows": "iTunes sẽ hiển thị iPod này là một mẫu 120 GB: RockWheel không lưu được cách iPod tự mô tả.",
   "linux": "Finder và iTunes sẽ hiển thị iPod này là một mẫu 120 GB: RockWheel không lưu được cách iPod tự mô tả."
  }
 },
 "errors": {
  "no_room": {
   "head": "iPod cần thêm {short_mb} MB dung lượng trống",
   "text": {
    "mac": "Hãy giải phóng một ít dung lượng (gỡ vài album trong Finder) rồi thử lại. Không có gì thay đổi trên iPod.",
    "windows": "Hãy giải phóng một ít dung lượng (gỡ vài album trong iTunes) rồi thử lại. Không có gì thay đổi trên iPod.",
    "linux": "Hãy giải phóng bớt dung lượng (xóa bớt nhạc khỏi iPod) rồi thử lại. Không có gì thay đổi trên iPod."
   }
  },
  "download": {
   "head": "Không tải về được RockWheel",
   "text": "Hãy kiểm tra kết nối Internet rồi bấm Tiếp tục."
  },
  "damaged": {
   "head": "Tệp tải về bị hỏng",
   "text": "Tổng kiểm tra không khớp, nên không sao chép gì cả. Hãy thử lại sau."
  },
  "unknown_bootloader": {
   "head": "Trình khởi động không như mong đợi",
   "text": "Trình khởi động của phiên bản này không phải loại mà ứng dụng biết. Không sao chép gì cả."
  },
  "missing": {
   "head": "Thư mục đó không có RockWheel cho iPod này",
   "text": "Hãy chọn thư mục phiên bản RockWheel, hoặc thư mục bản dựng có chứa rockbox.zip."
  },
  "no_build": {
   "head": "Phiên bản này không có RockWheel cho iPod này",
   "text": "Hãy cài đặt từ một thư mục có RockWheel cho iPod này, hoặc chờ phiên bản có nó. Không có gì thay đổi."
  },
  "archive": {
   "head": "Không đọc được các tệp",
   "text": "Tệp nén firmware bị hỏng hoặc không phải RockWheel cho iPod này. Không sao chép gì cả."
  },
  "files": {
   "head": "Không đọc được các tệp",
   "text": "Hãy sao chép báo cáo để gửi báo lỗi."
  },
  "no_ipod": {
   "head": "iPod chưa được kết nối",
   "text": "Hãy kết nối rồi bấm Tiếp tục."
  },
  "no_volume": {
   "head": "Không thấy ổ nhạc của iPod",
   "text": "Hãy chờ một chút, hoặc rút iPod ra rồi kết nối lại, sau đó bấm Tiếp tục."
  },
  "more_than_one": {
   "head": "Có nhiều hơn một iPod được kết nối",
   "text": "Chỉ giữ lại iPod bạn muốn cài đặt."
  },
  "mac_formatted": {
   "head": {
    "mac": "iPod này được định dạng cho Mac",
    "windows": "iPod này chưa được định dạng cho Windows"
   },
   "text": {
    "mac": "RockWheel cần định dạng Windows (FAT32). Hãy quay lại và chọn Xóa và cài RockWheel… để đổi. Không có gì thay đổi.",
    "windows": "RockWheel cần định dạng Windows (FAT32). Hãy khôi phục iPod trong iTunes trên PC này: iPod sẽ có FAT32 và bị xóa. Không có gì thay đổi.",
    "linux": "RockWheel cần định dạng Windows (FAT32), và trên Linux ứng dụng này chưa đổi được định dạng. Hãy khôi phục iPod trong iTunes trên PC chạy Windows, hoặc đổi định dạng bằng RockWheel trên máy Mac. Không có gì thay đổi."
   }
  },
  "erase_failed": {
   "head": "Không thể xóa iPod",
   "text": "Định dạng mới không được ghi: iPod vẫn như trước, định dạng cho Mac, với nhạc của bạn. Hãy kết nối lại và thử lần nữa."
  },
  "erase_half": {
   "head": "iPod mới bị xóa một nửa",
   "text": "Ổ đĩa của nó giờ không còn định dạng nào nguyên vẹn. Hãy khôi phục trong Finder: chọn iPod và bấm Khôi phục iPod, nó sẽ có lại phần mềm của Apple và định dạng Mac. Sau đó chạy lại RockWheel. Nếu Finder không thấy iPod, trước hết hãy đưa nó vào chế độ ổ đĩa: giữ Menu và Select đến khi nó khởi động lại, rồi giữ Select và Play."
  },
  "format_failed": {
   "head": "Không thể định dạng iPod",
   "text": "iPod đã bị xóa, và ổ nhạc mới của nó không ghi được. Hãy khôi phục trong Finder: chọn iPod và bấm Khôi phục iPod. Sau đó chạy lại RockWheel."
  },
  "erase_not_seen": {
   "head": "Máy Mac chưa thấy định dạng mới của iPod",
   "text": "iPod đã được xóa và định dạng cho Windows, và phần mềm của Apple vẫn khởi động trên đó. Hãy rút ra, cắm lại và chạy RockWheel: việc cài đặt sẽ tiếp tục từ đó. Khi RockWheel đã được cài, hãy đồng bộ iPod với Finder để lấy lại nhạc."
  },
  "convert_refused": {
   "head": "RockWheel không thể đổi định dạng của iPod này",
   "text": "Ổ đĩa của nó không được chia như RockWheel mong đợi cho iPod Video, photo hoặc classic, nên không có gì bị xóa. Hãy sao chép báo cáo để gửi issue."
  },
  "not_supported": {
   "head": "iPod này không được hỗ trợ",
   "text": "RockWheel chạy trên iPod Video (thế hệ 5 và 5.5), iPod photo và iPod classic. Không có gì thay đổi."
  },
  "not_supported_layout": {
   "head": "iPod này không được hỗ trợ",
   "text": {
    "mac": "RockWheel chạy trên iPod Video (thế hệ 5 và 5.5) và iPod photo, còn ổ đĩa của iPod này không được sắp xếp như của chúng. Nếu nó là một trong số đó, hãy khôi phục nó trong Finder (việc này xóa nó), rồi cài đặt RockWheel. Không có gì thay đổi.",
    "windows": "RockWheel chạy trên iPod Video (thế hệ 5 và 5.5) và iPod photo, còn ổ đĩa của iPod này không được sắp xếp như của chúng. Nếu nó là một trong số đó, hãy khôi phục nó trong iTunes hoặc Apple Devices (việc này xóa nó), rồi cài đặt RockWheel. Không có gì thay đổi.",
    "linux": "RockWheel chạy trên iPod Video (thế hệ 5 và 5.5) và iPod photo, còn ổ đĩa của iPod này không được sắp xếp như của chúng. Nếu đây là một trong số đó, hãy khôi phục nó trong Finder trên máy Mac hoặc iTunes trên PC (việc này xóa nó), rồi cài RockWheel. Không có gì thay đổi."
   }
  },
  "old_firmware": {
   "head": "iPod này cần phần mềm mới nhất của Apple trước",
   "text": {
    "mac": "iPod đang có phần mềm Apple {has}, còn RockWheel cần {needs}. Hãy chọn iPod trong Finder rồi bấm Cập nhật, không phải Khôi phục: cập nhật giữ lại nhạc của bạn. Sau đó chạy lại RockWheel. Không có gì thay đổi.",
    "windows": "iPod đang có phần mềm Apple {has}, còn RockWheel cần {needs}. Hãy chọn iPod trong iTunes rồi bấm Cập nhật, không phải Khôi phục: cập nhật giữ lại nhạc của bạn. Sau đó chạy lại RockWheel. Không có gì thay đổi.",
    "linux": "iPod đang có phần mềm Apple {has}, còn RockWheel cần {needs}. Hãy chọn iPod trong Finder trên máy Mac hoặc iTunes trên PC rồi bấm Cập nhật, không phải Khôi phục: cập nhật giữ lại nhạc của bạn. Sau đó chạy lại RockWheel. Không có gì thay đổi."
   },
   "classicWhy": "Hãy cập nhật nó trước khi cài RockWheel: cập nhật sau đó sẽ gỡ trình khởi động của RockWheel."
  },
  "unreadable": {
   "head": "Không đọc được iPod",
   "text": "Hãy kết nối lại rồi bấm Tiếp tục."
  },
  "not_allowed": {
   "head": "Mật khẩu không được chấp nhận",
   "text": {
    "mac": "Cần mật khẩu quản trị viên để đọc và chuẩn bị ổ đĩa của iPod. Không có gì thay đổi.",
    "windows": "Cần mật khẩu quản trị viên để đọc và chuẩn bị ổ đĩa của iPod. Không có gì thay đổi.",
    "linux": "Cần mật khẩu quản trị viên để đọc và chuẩn bị ổ đĩa của iPod. Không có gì thay đổi. Nếu bạn chưa đặt mật khẩu cho tài khoản này, như trên một Steam Deck mới, hãy mở Konsole rồi gõ passwd."
   }
  },
  "no_password": {
   "head": "Hệ thống không thể hỏi mật khẩu của bạn",
   "text": "Mở ổ đĩa của iPod cần mật khẩu của bạn. Trên Steam Deck, hãy đặt mật khẩu trước: mở Konsole rồi gõ passwd. Sau đó thử lại. Không có gì thay đổi."
  },
  "no_udisks": {
   "head": "RockWheel cần udisks2",
   "text": "RockWheel tìm và mở iPod qua udisks2, nhưng udisks2 không chạy trên máy tính này. Hãy cài gói udisks2 của hệ thống, hoặc cài RockWheel bằng tập lệnh trong terminal."
  },
  "no_bootloader_file": {
   "head": "Các tệp này không thể chuẩn bị iPod mới",
   "text": "Lần cài đặt đầu tiên cần bộ nạp khởi động của phiên bản cho iPod này. Hãy chọn thư mục phiên bản, hoặc cài đặt phiên bản mới nhất. Không có gì thay đổi."
  },
  "prepare_refused": {
   "head": "Không chuẩn bị được iPod",
   "text": "Firmware của nó không được sắp xếp như mong đợi. Hãy sao chép báo cáo để gửi báo lỗi. Không có gì thay đổi."
  },
  "restore_ipod": {
   "head": "Không thể cài RockWheel lên firmware của iPod này",
   "text": {
    "mac": "Phân vùng firmware của nó được sắp xếp theo cách mà trình cài đặt không thể thay đổi an toàn, nên không có gì thay đổi. Khôi phục iPod trong Finder sẽ sắp xếp lại: chọn iPod và bấm Khôi phục iPod. Việc này xóa iPod và gỡ những thay đổi mà các ứng dụng khác đã làm với phần mềm của Apple trên đó; sau đó hãy đồng bộ lại nhạc. Rồi cài đặt RockWheel.",
    "windows": "Phân vùng firmware của nó được sắp xếp theo cách mà trình cài đặt không thể thay đổi an toàn, nên không có gì thay đổi. Khôi phục iPod trong iTunes hoặc Apple Devices sẽ sắp xếp lại. Việc này xóa iPod và gỡ những thay đổi mà các ứng dụng khác đã làm với phần mềm của Apple trên đó; sau đó hãy đồng bộ lại nhạc. Rồi cài đặt RockWheel.",
    "linux": "Phân vùng firmware của nó được sắp xếp theo cách trình cài đặt không thể thay đổi an toàn, nên không có gì thay đổi. Khôi phục iPod trong Finder trên máy Mac hoặc iTunes trên PC sẽ sắp xếp lại. Việc đó xóa iPod và gỡ các thay đổi mà ứng dụng khác đã làm với phần mềm Apple trên đó; sau đó hãy chép nhạc lại. Rồi cài RockWheel."
   }
  },
  "cut_short": {
   "head": "Lần cài đặt trước đã bị ngắt giữa chừng",
   "text": {
    "mac": "Bản sao trên máy tính này của những gì lần cài đặt đó đã thay đổi bị hỏng hoặc không còn, nên RockWheel không thể hoàn tất hay hoàn tác nó. Firmware của iPod có thể chỉ mới thay đổi một nửa: hãy khôi phục iPod trong Finder (chọn iPod và bấm Khôi phục iPod; việc này xóa nó), rồi cài đặt RockWheel.",
    "windows": "Bản sao trên máy tính này của những gì lần cài đặt đó đã thay đổi bị hỏng hoặc không còn, nên RockWheel không thể hoàn tất hay hoàn tác nó. Firmware của iPod có thể chỉ mới thay đổi một nửa: hãy khôi phục iPod trong iTunes hoặc Apple Devices (việc này xóa nó), rồi cài đặt RockWheel.",
    "linux": "Bản sao trên máy tính này về những gì lần cài đặt đó đã thay đổi bị hỏng hoặc bị mất, nên RockWheel không thể hoàn tất hay hoàn tác. Firmware của iPod có thể đã bị đổi dở dang: hãy khôi phục iPod trong Finder trên máy Mac hoặc iTunes trên PC (việc này xóa nó), rồi cài RockWheel."
   }
  },
  "backup": {
   "head": "RockWheel không giữ được bản sao lưu",
   "text": "Trước tiên nó giữ trên máy tính này một bản sao những gì nó thay đổi, và đã không làm được. Không có gì thay đổi."
  },
  "backup_room": {
   "head": "Máy tính này không còn chỗ cho bản sao lưu",
   "text": "Trước khi thay đổi iPod, RockWheel giữ trên máy tính này một bản sao những gì nó thay đổi, và việc đó cần {short_mb} MB trống. Hãy giải phóng một ít dung lượng rồi bấm Tiếp tục. Không có gì thay đổi."
  },
  "unmount": {
   "head": "iPod đang được sử dụng",
   "text": "{by, select, none {Hãy đóng mọi cửa sổ đang mở trên iPod rồi bấm Tiếp tục. Không có gì thay đổi.} other {{by} đang dùng iPod. Hãy thoát ứng dụng đó rồi bấm Tiếp tục. Không có gì thay đổi.}}"
  },
  "rolled_back": {
   "head": "Không chuẩn bị được iPod",
   "text": "Những gì đã ghi đọc lại không giống, nên RockWheel đã đưa iPod về như cũ. Hãy kết nối lại rồi bấm Tiếp tục để thử lại."
  },
  "restore_failed": {
   "head": "iPod mới được chuẩn bị một nửa",
   "text": "RockWheel đã giữ trên máy tính này những gì nó thay đổi. Hãy kết nối lại iPod rồi bấm Tiếp tục: trước tiên nó sẽ hoàn tất hoặc hoàn tác thay đổi. Nếu trong lúc đó iPod không khởi động, chế độ ổ đĩa của nó vẫn hoạt động: hãy giữ nút giữa và Play trong khi máy khởi động lại."
  },
  "backup_copy": {
   "head": "RockWheel không giữ được bản sao lưu của nó",
   "text": "Không sao chép được bản sao lưu của iPod vào thư mục riêng của ứng dụng, nên nó vẫn ở nơi báo cáo cho biết. Hãy sao chép báo cáo để gửi báo lỗi."
  },
  "fda_refused": {
   "head": "macOS vẫn từ chối ổ đĩa của iPod",
   "text": "Truy cập toàn bộ ổ đĩa đã bật, nhưng macOS vẫn không cho RockWheel tiếp cận ổ đĩa của iPod. Hãy sao chép báo cáo để gửi báo lỗi. Không có gì thay đổi."
  },
  "prepare_failed": {
   "head": "Không chuẩn bị được iPod",
   "text": "Không có gì thay đổi trên iPod. Chi tiết cho biết lý do; hãy bấm Tiếp tục để thử lại, và sao chép báo cáo nếu lỗi lặp lại."
  },
  "check_unknown": {
   "head": "Không đọc được ổ đĩa của iPod",
   "text": "Hãy kết nối lại iPod rồi bấm Tiếp tục. Không có gì thay đổi."
  },
  "check_failed": {
   "head": "Không kiểm tra được iPod",
   "text": "Hãy kết nối lại iPod rồi bấm Tiếp tục. Không có gì thay đổi."
  },
  "ipod_changed": {
   "head": "iPod đã thay đổi",
   "text": "Chỉ kết nối iPod bạn đã dùng lúc đầu, rồi thử lại."
  },
  "write": {
   "head": "Quá trình sao chép đã dừng",
   "text": "Hãy kết nối lại iPod rồi bấm Tiếp tục: bản cập nhật sẽ tiếp tục từ đây. Cho đến lúc đó, iPod khởi động phiên bản trước."
  },
  "full": {
   "head": "iPod đã đầy",
   "text": "Hãy giải phóng một ít dung lượng rồi bấm Tiếp tục. Cho đến lúc đó, iPod khởi động phiên bản trước."
  },
  "read": {
   "head": "Không đọc lại được bản sao",
   "text": "Hãy kết nối lại iPod rồi bấm Tiếp tục để kiểm tra lại."
  },
  "remount": {
   "head": "Không kiểm tra được bản sao",
   "text": "{by, select, none {Hãy đóng mọi cửa sổ Finder đang mở trên iPod rồi bấm Tiếp tục.} other {{by} đang dùng iPod. Hãy thoát ứng dụng đó rồi bấm Tiếp tục.}}",
   "lost": "Ổ nhạc của iPod không được gắn lại sau khi RockWheel tháo nó ra để kiểm tra. Hãy kết nối lại iPod rồi bấm Tiếp tục để kiểm tra lại bản sao.",
   "otherDisk": "Ổ của iPod xuất hiện lại trên một đĩa mà RockWheel không xác nhận được là iPod này, nên không đọc gì từ đó. Chỉ kết nối iPod bạn đã dùng lúc đầu, rồi bấm Tiếp tục.",
   "busy": "Ổ của iPod vẫn đang được dùng nên không thể tháo ra để kiểm tra, và macOS không cho biết thứ gì đang dùng nó. Hãy thoát mọi ứng dụng có thể đang dùng iPod rồi bấm Tiếp tục."
  },
  "mismatch": {
   "head": "Bản sao không khớp, hai lần",
   "text": "Một tệp đọc lại khác đi sau khi được ghi lại. iPod có thể gặp sự cố ổ đĩa: hãy sao chép báo cáo để gửi báo lỗi, rồi bấm Tiếp tục để thử thêm một lần."
  },
  "generic": {
   "head": "Đã xảy ra lỗi",
   "text": "Hãy sao chép báo cáo để gửi báo lỗi."
  },
  "afterErase": "iPod đã bị xóa và giờ có định dạng Windows; phần mềm của Apple vẫn khởi động trên đó. Bấm Tiếp tục để cài RockWheel. Khi đã cài xong, hãy đồng bộ iPod với Finder để lấy lại nhạc.",
  "erasedNote": "iPod đã bị xóa và có định dạng Windows: khi RockWheel đã được cài, hãy đồng bộ với Finder để lấy lại nhạc.",
  "nothingChanged": "Không có gì thay đổi.",
  "cancelledHead": "Hộp thoại mật khẩu đã bị hủy",
  "classic_erase_failed": {
   "head": "Không thể xóa iPod",
   "text": "Định dạng mới không thành công: iPod vẫn như trước, cùng nhạc của bạn. Hãy kết nối lại và thử lại."
  },
  "classic_unfinished": {
   "head": "Việc chuyển iPod sang định dạng Windows chưa hoàn tất",
   "text": "iPod đã bị xóa. Hãy kết nối lại ở chế độ ổ đĩa của Apple và chạy RockWheel: nó sẽ định dạng iPod thêm một lần. Đừng định dạng nó trong Windows."
  },
  "classic_damaged": {
   "head": "Không thể đưa ổ đĩa của iPod về như cũ",
   "text": "iPod đã bị xóa. Hãy khôi phục nó trong Finder hoặc iTunes: việc này định dạng lại nó, và đồng bộ sẽ đưa nhạc của bạn trở lại. Hãy sao chép báo cáo để gửi issue."
  },
  "classic_not_seen": {
   "head": "Máy tính chưa thấy định dạng mới của iPod",
   "text": "iPod đã bị xóa và định dạng cho Windows. Hãy rút nó ra, kết nối lại ở chế độ ổ đĩa của Apple và chạy RockWheel: nó sẽ cài tiếp từ đó."
  },
  "remove_failed": {
   "head": "Không thể gỡ RockWheel",
   "text": "Không có gì thay đổi. Chi tiết cho biết lý do."
  },
  "remove_damaged": {
   "head": "Phân vùng firmware của iPod có thể bị hỏng",
   "text": "Dữ liệu đã ghi đọc lại không khớp, và không thể đưa nội dung cũ trở lại. Hãy khôi phục iPod trong Finder hoặc iTunes: việc này xóa nó, và đồng bộ sẽ đưa nhạc của bạn trở lại. Hãy sao chép báo cáo để gửi issue."
  },
  "remove_nothing": {
   "head": "iPod này không có trình khởi động của RockWheel",
   "text": "Nó đã khởi động phần mềm của Apple. Không có gì thay đổi."
  }
 },
 "stopped": {
  "head": "Đã dừng",
  "text": "Bản cập nhật chưa xong. Cho đến khi xong, iPod khởi động phiên bản trước. Lần sau ứng dụng sẽ đề nghị hoàn tất.",
  "textEarly": "Không có gì thay đổi trên iPod."
 },
 "copyReport": "Sao chép báo cáo",
 "copied": "Đã sao chép",
 "continueButton": "Tiếp tục",
 "finishButton": "Hoàn tất cập nhật",
 "back": "Quay lại",
 "details": "Chi tiết",
 "fda": {
  "head": "Cho phép RockWheel tiếp cận ổ đĩa của iPod",
  "text": "macOS không cho RockWheel đọc hoặc chuẩn bị ổ đĩa của iPod, kể cả với mật khẩu của bạn. Nó cần Truy cập toàn bộ ổ đĩa một lần:",
  "steps": [
   "Mở Cài đặt hệ thống › Quyền riêng tư & Bảo mật › Truy cập toàn bộ ổ đĩa.",
   "Bật RockWheel. Nếu không có trong danh sách, hãy thêm bằng +: nó nằm trong Ứng dụng.",
   "Nếu macOS yêu cầu thoát RockWheel, hãy cho phép rồi mở lại.",
   "Bấm Thử lại."
  ],
  "open": "Mở Cài đặt",
  "again": "Thử lại",
  "note": "RockWheel chỉ dùng quyền này cho ổ đĩa của iPod. Sau đó bạn có thể tắt lại quyền truy cập."
 },
 "options": {
  "head": "Tùy chọn",
  "games": {
   "title": "Trò chơi bổ sung",
   "text": "Tám trò chơi từ Rockbox trong Tiện ích › Trò chơi, luôn được cập nhật cùng mỗi bản cập nhật.",
   "always": "{games} luôn có sẵn.",
   "pendingOn": "Trò chơi bổ sung sẽ được thêm khi bạn cài đặt hoặc cập nhật.",
   "pendingOff": "Trò chơi bổ sung sẽ được gỡ khi bạn cài đặt hoặc cập nhật.",
   "pendingAdd": "{n, plural, other {{games} sẽ được thêm khi bạn cài đặt hoặc cập nhật.}}",
   "pendingDrop": "{n, plural, other {{games} sẽ được gỡ khi bạn cài đặt hoặc cập nhật.}}",
   "noIpod": "Hãy kết nối iPod để chọn.",
   "noGames": "Phiên bản mới nhất không có trò chơi bổ sung cho iPod này.",
   "names": {
    "2048": "2048",
    "bubbles": "Bong bóng",
    "clix": "Clix",
    "reversi": "Cờ lật",
    "rockblox": "Rockblox",
    "sokoban": "Sokoban",
    "spacerocks": "Space Rocks",
    "sudoku": "Sudoku",
    "brickmania": "Phá gạch",
    "solitaire": "Xếp bài",
    "jewels": "Đá quý",
    "minesweeper": "Dò mìn",
    "blackjack": "Xì dách"
   }
  },
  "folders": {
   "title": "Thư mục danh sách phát",
   "text": {
    "mac": "Finder không đồng bộ thư mục danh sách phát sang iPod này. Hãy chuyển chúng từ Nhạc, chúng sẽ xuất hiện sau lần đồng bộ tiếp theo.",
    "windows": "iTunes không đồng bộ thư mục danh sách phát sang iPod này. Hãy chuyển chúng từ iTunes, chúng sẽ xuất hiện sau lần đồng bộ tiếp theo."
   },
   "more": {
    "mac": "Khi bạn đổi thư mục, hãy chuyển lại. Chỉ tên các thư mục và danh sách phát nào nằm trong đó được đưa sang iPod.",
    "windows": "Khi bạn đổi thư mục, hãy chuyển lại. Chỉ tên các thư mục và danh sách phát nào nằm trong đó được đưa sang iPod."
   },
   "hint": {
    "mac": "macOS sẽ hỏi một lần xem RockWheel có được đọc danh sách phát của bạn trong Nhạc không.",
    "windows": "Cần iTunes từ trang web của Apple: bản từ Microsoft Store không đọc được."
   },
   "go": {
    "mac": "Chuyển từ Nhạc",
    "windows": "Chuyển từ iTunes"
   },
   "reading": {
    "mac": "Đang đọc danh sách phát của bạn trong Nhạc…",
    "windows": "Đang đọc danh sách phát của bạn trong iTunes…"
   },
   "done": "{folders, plural, other {Đã chuyển # thư mục chứa {playlists, plural, other {# danh sách phát}} sang iPod. Chúng sẽ xuất hiện sau lần đồng bộ tiếp theo.}}",
   "none": {
    "mac": "Nhạc không có thư mục danh sách phát nào, nên không ghi gì cả: iPod giữ các thư mục đang có. Nếu Nhạc vừa mới mở, hãy chờ thư viện tải xong rồi thử lại.",
    "windows": "iTunes không có thư mục danh sách phát nào, nên không ghi gì cả: iPod giữ các thư mục đang có. Nếu iTunes vừa mới mở, hãy chờ thư viện tải xong rồi thử lại."
   },
   "needsRockWheel": "Hãy cài đặt RockWheel trước, vì các thư mục được đưa vào thư mục riêng của nó trên iPod.",
   "openAutomation": "Mở Cài đặt",
   "errors": {
    "not_allowed": {
     "mac": "RockWheel không được phép đọc Nhạc. Trong Cài đặt hệ thống › Quyền riêng tư & Bảo mật › Tự động hóa, hãy bật Nhạc dưới RockWheel rồi thử lại. Không ghi gì cả.",
     "windows": "iTunes đã từ chối. Không ghi gì cả."
    },
    "no_answer": {
     "mac": "Nhạc không phản hồi. Hãy mở Nhạc, đóng mọi cửa sổ nó hiển thị rồi thử lại. Không ghi gì cả.",
     "windows": "iTunes không phản hồi. Hãy mở iTunes, đóng mọi cửa sổ nó hiển thị rồi thử lại. Không ghi gì cả."
    },
    "no_itunes": "Không kết nối được với iTunes. Hãy cài iTunes từ trang web của Apple (bản từ Microsoft Store không đọc được), mở nó một lần rồi thử lại. Không ghi gì cả.",
    "unreadable": {
     "mac": "Không đọc được phản hồi của Nhạc. Không ghi gì cả.",
     "windows": "Không đọc được phản hồi của iTunes. Không ghi gì cả."
    },
    "failed": {
     "mac": "Đọc danh sách phát trong Nhạc không thành công. Không ghi gì cả.",
     "windows": "Đọc danh sách phát trong iTunes không thành công. Không ghi gì cả."
    },
    "no_rockwheel": "Hãy cài đặt RockWheel trước: các thư mục được đưa vào thư mục riêng của nó trên iPod. Không ghi gì cả.",
    "no_ipod": "Hãy kết nối iPod rồi thử lại. Không ghi gì cả.",
    "more_than_one": "Có nhiều hơn một iPod được kết nối. Chỉ giữ lại một chiếc rồi thử lại. Không ghi gì cả.",
    "mac_formatted": "iPod này cần định dạng Windows (FAT32) trước. Không ghi gì cả.",
    "no_volume": "Không thấy ổ nhạc của iPod. Hãy chờ một chút rồi thử lại. Không ghi gì cả.",
    "ipod_changed": "iPod đã thay đổi trong khi đang đọc danh sách phát. Hãy kết nối lại rồi thử lại. Không ghi gì cả.",
    "write": "Không ghi được các thư mục vào iPod. Hãy kết nối lại rồi chuyển lại chúng.",
    "generic": "Đã xảy ra lỗi. Không ghi gì cả."
   }
  },
  "covers": {
   "title": "Ảnh bìa",
   "line": {
    "awaitingSync": "Ảnh bìa chưa được đồng bộ. Hãy đồng bộ iPod.",
    "waiting": "{n, plural, other {# ảnh bìa chưa được đồng bộ. Hãy đồng bộ lại.}}",
    "cantShow": "{n, plural, =1 {1 ảnh bìa không hiển thị được trên iPod. Hãy bấm nút bên dưới để tạo một bản sao mà nó hiển thị được.} other {# ảnh bìa không hiển thị được trên iPod. Hãy bấm nút bên dưới để tạo các bản sao mà nó hiển thị được.}}",
    "noArtwork": {
     "mac": "{n, plural, other {# bài hát không có ảnh bìa trong Nhạc. Hãy thêm ảnh bìa trong Nhạc rồi đồng bộ.}}",
     "windows": "{n, plural, other {# bài hát không có ảnh bìa trong iTunes. Hãy thêm ảnh bìa trong iTunes rồi đồng bộ.}}",
     "linux": "{n, plural, other {# bài hát không có ảnh bìa trong ứng dụng bạn dùng để đồng bộ. Hãy thêm ảnh bìa ở đó rồi đồng bộ.}}"
    },
    "blurry": "Một số ảnh bìa trông bị mờ ở menu chính. Chọn “Tạo lại ảnh bìa đã đồng bộ” trên iPod rồi đồng bộ.",
    "allFine": "Tất cả ảnh bìa đã có trên iPod."
   },
   "go": "Tạo ảnh bìa cho bài hát thêm thủ công",
   "goCount": "{n, plural, other {Tạo ảnh bìa cho # bài hát thêm thủ công}}",
   "synced": "Bài hát đã đồng bộ nhận ảnh bìa từ máy tính của bạn.",
   "allSynced": "Mọi bài hát trên iPod này đều đã đồng bộ. Ảnh bìa của chúng đến từ máy tính của bạn."
  },
  "extcovers": {
   "hint": "Hình được lấy từ chính bài hát, hoặc từ cover.jpg hay folder.jpg nằm cạnh bài hát.",
   "stop": "Dừng",
   "stopping": "Đang dừng…",
   "reading": "Đang đọc bài hát trên iPod…",
   "readingCount": "Đang đọc bài hát trên iPod… {done}/{total}",
   "making": "Đang tạo ảnh bìa… {done}/{total}",
   "writing": "Đang ghi ảnh bìa vào iPod…",
   "done": "{n, plural, other {Đã đưa # ảnh bìa vào iPod.}}",
   "leftOut": "{n, plural, other {# ảnh không đủ chỗ. iPod tự tạo những ảnh nó có thể.}}",
   "clashing": "{n, plural, other {# hình được để iPod tự tạo: mỗi hình có phần đầu và cuối giống một hình khác, và iPod sẽ nhầm chúng.}}",
   "undecodable": "{n, plural, other {Không đọc được # hình.}}",
   "eject": "Hãy tháo iPod ra, ảnh bìa sẽ xuất hiện sau khi nó cập nhật thư viện.",
   "noPictures": "Không bài hát thêm thủ công nào có hình, cả trong bài hát lẫn bên cạnh.",
   "allKnown": "iPod đã có ảnh bìa của mọi bài hát thêm thủ công.",
   "knownRest": "iPod đã có những ảnh còn lại.",
   "unreadable": "Không đọc được hình của các bài hát này. Không ghi gì cả.",
   "noRoom": "iPod không còn chỗ cho ảnh bìa. Hãy giải phóng dung lượng rồi thử lại. Không ghi gì cả.",
   "stopped": "Đã dừng. Không ghi gì cả.",
   "needsRockWheel": "Hãy cài đặt RockWheel trước, vì ảnh bìa được đưa vào thư mục riêng của nó trên iPod.",
   "errors": {
    "older": "Hãy cập nhật RockWheel trước: phiên bản trên iPod này không nhận ảnh bìa từ máy tính. Không ghi gì cả.",
    "read": "Không đọc được bài hát trên iPod. Hãy kết nối lại rồi thử lại. Không ghi gì cả.",
    "not_allowed": "macOS không cho RockWheel đọc iPod: hãy cho phép trong Cài đặt hệ thống › Quyền riêng tư & Bảo mật › Tệp và thư mục › RockWheel › Ổ đĩa di động. Không ghi gì cả.",
    "not_allowed_old": "macOS không cho RockWheel đọc iPod: hãy cho phép trong Tùy chọn Hệ thống › Bảo mật & Quyền riêng tư › Quyền riêng tư › Tệp và thư mục › RockWheel › Ổ đĩa di động. Không ghi gì cả.",
    "write": "Không ghi được ảnh bìa vào iPod. Hãy kết nối lại rồi thử lại."
   }
  },
  "damaged": {
   "title": "Tệp bị hỏng",
   "none": "iPod chưa thấy tệp nào bị hỏng.",
   "songs": "{n, plural, other {# bài hát bị hỏng.}}",
   "albums": "{n, plural, other {Ảnh bìa của # album bị hỏng.}}",
   "both": "{songs, plural, other {# bài hát}} và {albums, plural, other {ảnh bìa của # album}} bị hỏng.",
   "pictures": "{n, plural, other {iPod không đọc được # hình.}}",
   "review": "Xem lại…",
   "under": {
    "mac": "RockWheel tìm tệp bị hỏng trong các nhật ký iPod ghi mỗi lần bạn kết nối nó. Danh sách được giữ trên máy Mac này.",
    "windows": "RockWheel tìm tệp bị hỏng trong các nhật ký iPod ghi mỗi lần bạn kết nối nó. Danh sách được giữ trên PC này.",
    "linux": "RockWheel tìm tệp bị hỏng trong các nhật ký iPod ghi mỗi lần bạn kết nối nó. Danh sách được giữ trên máy tính này."
   }
  },
  "language": {
   "title": "Ngôn ngữ",
   "automatic": "Tự động: {language}"
  }
 },
 "logs": {
  "head": "Gửi nhật ký của iPod",
  "sub": "RockWheel gom các tệp này từ iPod vào một tệp zip trong thư mục Tải về. Bạn tự gửi tệp zip, qua email hoặc trên GitHub.",
  "what": {
   "health": "lỗi, pin, chế độ ngủ và tốc độ bộ xử lý",
   "crash": "sự cố và treo máy",
   "accessory": "tin nhắn giữa iPod và ô tô, đế cắm hoặc điều khiển từ xa",
   "drive": "kiểu và tính năng của ổ đĩa, không có số sê-ri",
   "older": "các mục cũ hơn của {name}"
  },
  "tooBig": "trên 1 MB, bỏ qua",
  "kb": "{n} KB",
  "mb": "{n} MB",
  "about": "khoảng {size}",
  "hide": "Bỏ tên bài hát và đường dẫn",
  "named": "{n, plural, =0 {Không dòng nào có tên bài hát, album hay tệp.} =1 {1 dòng có tên bài hát, album hoặc tệp. Tên đó sẽ thành <song 1>, <album 1> hoặc tương tự.} other {# dòng có tên bài hát, album hoặc tệp. Các tên sẽ thành <song 1>, <album 1> và tương tự.}}",
  "car": "Tên trong tin nhắn giữa iPod và ô tô cũng được bỏ đi.",
  "githubHides": "Với GitHub, tên bài hát và đường dẫn luôn được bỏ đi.",
  "note": "Đã xảy ra chuyện gì? (không bắt buộc)",
  "notePublic": "Trên GitHub, ghi chú của bạn là công khai. Nó trở thành tiêu đề và nội dung của issue.",
  "placeholder": "Ví dụ: iPod bị treo khi tôi mở Cover Flow.",
  "preview": "Hiển thị nội dung sẽ gửi",
  "legend": "Các từ được tô sáng thay cho tên. Phần còn lại đúng như iPod đã ghi.",
  "legendRaw": "Đây đúng như iPod đã ghi.",
  "ways": "Email chỉ đến tác giả của RockWheel. Ai cũng đọc được một issue trên GitHub và các nhật ký trong đó.",
  "cancel": "Hủy",
  "github": "Mở issue trên GitHub",
  "email": "Tạo email",
  "done": "Xong",
  "reading": "Đang đọc nhật ký trên iPod…",
  "busy": "Hãy đợi RockWheel xong việc với iPod, rồi thử lại.",
  "readFailed": "Không đọc được nhật ký từ iPod. Hãy kết nối lại, rồi thử lại.",
  "none": "iPod này chưa có nhật ký nào.",
  "saveFailed": "Không lưu được tệp zip vào thư mục Tải về.",
  "saved": "{hidden, select, yes {{zip} nằm trong Tải về, đã bỏ tên bài hát và đường dẫn.} other {{zip} nằm trong Tải về, với nhật ký đúng như iPod đã ghi.}}",
  "mail": {
   "head": "Email của bạn đã sẵn sàng",
   "composed": {
    "mac": "Mail có một thư mới gửi tác giả của RockWheel, kèm tệp zip và ghi chú của bạn. Hãy xem lại thư, rồi bấm Gửi trong Mail.",
    "windows": "Chương trình thư của bạn có một thư mới gửi tác giả của RockWheel, kèm tệp zip và ghi chú của bạn. Hãy xem lại thư, rồi gửi đi."
   },
   "composedNote": "Chương trình thư của bạn có một thư mới gửi tác giả của RockWheel, kèm ghi chú của bạn. Hãy xem lại thư, rồi gửi đi.",
   "ifMissing": "Nếu tệp zip không có trong thư, hãy kéo nó vào từ thư mục Tải về.",
   "dragIn": "Hãy kéo tệp zip vào thư từ thư mục Tải về.",
   "anyAccount": "Bạn cũng có thể gửi tệp zip từ bất kỳ tài khoản email nào đến {address}.",
   "noApp": "Không có chương trình thư nào mở ra. Hãy gửi tệp zip từ bất kỳ tài khoản email nào đến {address}."
  },
  "issue": {
   "head": "Hoàn tất issue trên GitHub",
   "opened": "Một issue mới đang mở trong trình duyệt. Ghi chú của bạn, kiểu iPod và cả hai phiên bản đã được điền sẵn.",
   "noBrowser": "Trình duyệt không mở. Hãy tạo issue tại {address}, rồi kéo tệp zip vào nội dung của nó.",
   "steps": [
    "Đăng nhập GitHub nếu được hỏi.",
    "Kéo tệp zip từ thư mục Tải về vào nội dung issue.",
    "Bấm Create."
   ],
   "publicHead": "Issue này công khai.",
   "public": "Ai cũng đọc được nó và các nhật ký, nên với GitHub, tên bài hát và đường dẫn luôn được bỏ đi."
  }
 },
 "report": {
  "head": "Tệp bị hỏng trên iPod",
  "sub": "{since, select, none {Khi bạn sửa một tệp, tệp đó sẽ rời khỏi danh sách này sau lần cập nhật thư viện tiếp theo của iPod.} other {iPod tìm thấy chúng từ {since}. Khi bạn sửa một tệp, tệp đó sẽ rời khỏi danh sách này sau lần cập nhật thư viện tiếp theo của iPod.}}",
  "synced": "Đã đồng bộ",
  "syncedSongs": "{n, plural, other {# bài hát đã đồng bộ}}",
  "how": "{how, select, before {dừng trước khi có âm thanh} after {dừng sau khi đã bắt đầu phát} other {không đọc được thẻ của bài}}",
  "now": "{now, select, gone {đã bị xóa từ đó} other {đã được thay từ đó}}",
  "picture": "{p, select, folder {hình của thư mục} other {hình bên trong bài hát}}",
  "frozeFile": "Một tệp {format} {size}",
  "songs": "{n, plural, other {# bài hát}}",
  "songsNamed": "{n, plural, other {# bài hát được nêu tên}}",
  "allOf": "{n, plural, =1 {bài hát duy nhất của nó} other {cả # bài hát của nó}}",
  "ofIts": "{n} trong {total, plural, other {# bài hát của nó}}",
  "more": {
   "songs": "{n, plural, other {Hiển thị thêm # bài hát}}",
   "files": "{n, plural, other {Hiển thị thêm # tệp}}",
   "albums": "{n, plural, other {Hiển thị thêm # album}}",
   "pictures": "{n, plural, other {Hiển thị thêm # hình}}"
  },
  "named": {
   "plays": "{n, plural, other {iPod chỉ nêu tên vài bài hát mỗi lần, nên thêm # lần phát lỗi không có tên.}}",
   "albums": "{total, plural, =1 {iPod đã nêu tên {n} trong # album. Một lần tạo lại sẽ sửa được.} other {iPod đã nêu tên {n} album đầu tiên trong # album. Một lần tạo lại sẽ sửa tất cả.}}",
   "some": "{total, plural, other {iPod đã nêu tên {n} trong số #. Mỗi lần nó chỉ nêu tên vài mục. Hãy sửa những mục này và tháo iPod. Sau khi nó cập nhật thư viện, hãy kết nối lại để xem các mục tiếp theo.}}",
   "list": "{total, plural, other {Danh sách của iPod nêu tên {n} trong số #. Sau khi bạn sửa những mục này, lần cập nhật thư viện tiếp theo sẽ liệt kê phần còn lại.}}"
  },
  "groups": {
   "left_out": {
    "title": "Bài hát bị bỏ ra ngoài thư viện",
    "text": "{n, plural, =1 {iPod không đọc được thẻ của bài hát này, nên không hiện nó trong Nhạc. Bài hát được sao chép vào iPod mà không qua đồng bộ.} other {iPod không đọc được thẻ của các bài hát này, nên không hiện chúng trong Nhạc. Chúng được sao chép vào iPod mà không qua đồng bộ.}}",
    "advice": "Hãy đặt một bản tốt vào chỗ của nó, hoặc xóa tệp. iPod sẽ đọc lại nó ở lần cập nhật thư viện tiếp theo."
   },
   "not_played": {
    "title": "Bài hát không phát được",
    "text": "{n, plural, =1 {iPod không phát được bài này vì tệp có lỗi.} other {iPod không phát được các bài này vì các tệp có lỗi.}}",
    "advice": {
     "mac": "{has, select, synced {Hãy phát bài hát trong Nhạc trên máy Mac này. Nếu ở đó cũng không phát được, chính bài hát bị hỏng, nên hãy thay nó trong Nhạc rồi đồng bộ. Nếu phát được, hãy gửi nhật ký của iPod.} sideloaded {Hãy đặt một bản tốt vào chỗ của nó, hoặc xóa tệp.} other {Hãy phát một bài đã đồng bộ trong Nhạc trên máy Mac này. Nếu ở đó cũng không phát được, chính bài hát bị hỏng, nên hãy thay nó trong Nhạc rồi đồng bộ. Nếu phát được, hãy gửi nhật ký của iPod. Với tệp thêm thủ công, hãy thay bằng một bản tốt hoặc xóa nó.}}",
     "windows": "{has, select, synced {Hãy phát bài hát trong iTunes trên PC này. Nếu ở đó cũng không phát được, chính bài hát bị hỏng, nên hãy thay nó trong iTunes rồi đồng bộ. Nếu phát được, hãy gửi nhật ký của iPod.} sideloaded {Hãy đặt một bản tốt vào chỗ của nó, hoặc xóa tệp.} other {Hãy phát một bài đã đồng bộ trong iTunes trên PC này. Nếu ở đó cũng không phát được, chính bài hát bị hỏng, nên hãy thay nó trong iTunes rồi đồng bộ. Nếu phát được, hãy gửi nhật ký của iPod. Với tệp thêm thủ công, hãy thay bằng một bản tốt hoặc xóa nó.}}",
     "linux": "{has, select, synced {Hãy phát bài hát trong ứng dụng bạn dùng để đồng bộ. Nếu ở đó cũng không phát được, chính bài hát bị hỏng, nên hãy thay nó ở đó rồi đồng bộ. Nếu phát được, hãy gửi nhật ký của iPod.} sideloaded {Hãy đặt một bản tốt vào chỗ của nó, hoặc xóa tệp.} other {Hãy phát một bài đã đồng bộ trong ứng dụng bạn dùng để đồng bộ. Nếu ở đó cũng không phát được, chính bài hát bị hỏng, nên hãy thay nó ở đó rồi đồng bộ. Nếu phát được, hãy gửi nhật ký của iPod. Với tệp thêm thủ công, hãy thay bằng một bản tốt hoặc xóa nó.}}"
    }
   },
   "froze": {
    "title": "Tệp làm iPod bị treo",
    "text": "{n, plural, =1 {iPod bị treo hoặc khởi động lại trong khi đọc thẻ của tệp này. Giờ nó để tệp ngoài thư viện cho đến khi tệp thay đổi.} other {iPod bị treo hoặc khởi động lại trong khi đọc thẻ của các tệp này. Giờ nó để chúng ngoài thư viện cho đến khi chúng thay đổi.}}",
    "advice": "Hãy đặt một bản tốt vào chỗ của nó, hoặc xóa tệp."
   },
   "noise": {
    "title": "Album có ảnh bìa đồng bộ bị hỏng",
    "text": "{n, plural, =1 {Một số ảnh bìa đồng bộ vào iPod cho album này bị hỏng. iPod hiện một bản tốt khác của ảnh bìa nếu có, nếu không thì không hiện ảnh bìa nào.} other {Một số ảnh bìa đồng bộ vào iPod cho các album này bị hỏng. iPod hiện một bản tốt khác của ảnh bìa nếu có, nếu không thì không hiện ảnh bìa nào.}}",
    "advice": "Hãy chọn “Tạo lại ảnh bìa đã đồng bộ” trên iPod, rồi đồng bộ. Lần đồng bộ đó sao chép lại mọi ảnh bìa và có thể mất một lúc."
   },
   "cant_show": {
    "title": "Ảnh bìa iPod không hiển thị được",
    "text": "{n, plural, =1 {Bài hát thêm thủ công này có hình ở dạng PNG hoặc JPEG lũy tiến, và iPod không hiển thị được những hình đó.} other {Các bài hát thêm thủ công này có hình ở dạng PNG hoặc JPEG lũy tiến, và iPod không hiển thị được những hình đó.}}",
    "advice": "RockWheel có thể tạo bản sao mà iPod hiển thị được."
   },
   "pictures": {
    "title": "Hình iPod không đọc được",
    "text": "{n, plural, =1 {Hình này của một bài hát thêm thủ công bị hỏng, hoặc ở định dạng iPod không đọc.} other {Các hình này của những bài hát thêm thủ công bị hỏng, hoặc ở định dạng iPod không đọc.}}",
    "advice": "Hãy mở hình trong một trình chỉnh sửa ảnh và lưu lại dưới dạng JPEG."
   }
  },
  "unplugged": "{n, plural, =1 {iPod đã bị rút ra một lần mà không tháo sau khi máy tính ghi vào nó. Hãy tháo nó trước khi rút ra, vì tệp đang được ghi có thể bị hỏng.} other {iPod đã bị rút ra # lần mà không tháo sau khi máy tính ghi vào nó. Hãy tháo nó trước khi rút ra, vì tệp đang được ghi có thể bị hỏng.}}",
  "limits": "Danh sách này chỉ có những gì iPod nhận thấy. MP3 vẫn phát tiếp qua phần bị hỏng, và iPod chỉ tìm thấy các bài hỏng khác khi phát chúng."
 },
 "lastfm": {
  "send": "Gửi các bài tôi đã nghe lên Last.fm",
  "text": {
   "mac": "Khi bạn kết nối iPod có RockWheel, các bài hát nó đã phát sẽ được gửi vào tài khoản Last.fm của bạn. Khi tùy chọn này bật, RockWheel giữ một biểu tượng trên thanh menu.",
   "windows": "Khi bạn kết nối iPod có RockWheel, các bài hát nó đã phát sẽ được gửi vào tài khoản Last.fm của bạn. Khi tùy chọn này bật, RockWheel giữ một biểu tượng trong vùng thông báo."
  },
  "signingIn": "Cho phép RockWheel trên trang Last.fm trong trình duyệt, rồi quay lại đây.",
  "openPage": "Mở lại trang",
  "cancel": "Hủy",
  "signInFailed": "Không đăng nhập được: {error}",
  "failed": "Không gửi được: {error}",
  "loginFailed": "Không thể thay đổi việc khởi động khi đăng nhập: {error}",
  "moveFirst": "Trước hết hãy chuyển RockWheel vào thư mục Ứng dụng: trình trợ giúp Last.fm khởi động khi đăng nhập từ nơi RockWheel đang nằm.",
  "move": "Chuyển vào Ứng dụng",
  "moveFailed": "Không thể chuyển RockWheel: {error}",
  "moveDenied": "macOS không cho RockWheel thay đổi bản sao trong thư mục Ứng dụng. Hãy tự kéo RockWheel vào đó, hoặc cho phép trong Cài đặt hệ thống › Quyền riêng tư & Bảo mật › Quản lý ứng dụng, rồi thử lại.",
  "moveNotYours": "Bản sao RockWheel trong thư mục Ứng dụng thuộc về người dùng khác hoặc macOS, nên bản này không thay thế được. Hãy tự kéo RockWheel vào đó: Finder sẽ hỏi mật khẩu của bạn.",
  "logKept": "Không thể làm trống nhật ký của iPod, nên các lượt phát sẽ được kiểm tra lại vào lần sau; không lượt nào bị gửi hai lần.",
  "signedIn": "Đã đăng nhập là {name}",
  "signOut": "Đăng xuất khỏi Last.fm",
  "atLogin": "Khởi động khi đăng nhập",
  "notify": "Báo cho tôi sau mỗi lần gửi",
  "notifyOff": "Thông báo của RockWheel Last.fm đang tắt trong Cài đặt hệ thống",
  "notifyOffOld": "Thông báo của RockWheel Last.fm đang tắt trong Tùy chọn hệ thống",
  "notifyOpen": "Mở cài đặt thông báo",
  "notifyOpenOld": "Mở tùy chọn thông báo",
  "stopped": "Đã dừng gửi: sẽ không gửi gì cho đến khi bạn bắt đầu lại ở đây hoặc đăng nhập lại.",
  "start": "Bắt đầu",
  "signInAgain": "Đăng nhập lại",
  "waitingPlays": "{n, plural, other {# lượt phát đang chờ lần gửi tới.}}",
  "tooOld": "{n, plural, other {# lượt phát cũ hơn hai tuần, Last.fm không nhận.}}",
  "ahead": "{n, plural, other {# lượt phát có ngày giờ sớm hơn đồng hồ máy tính này hơn một ngày: có lẽ đồng hồ của iPod bị sai.}}",
  "review": "Xem lại…",
  "aheadSheet": {
   "head": "Lượt phát có ngày trong tương lai",
   "text": "Đồng hồ của máy tính này chỉ {now} ({zone}). iPod đã ghi các lượt phát này muộn hơn hơn một ngày, nên Last.fm sẽ không nhận: chúng đang chờ trong nhật ký của iPod.",
   "logged": "Thời điểm ghi",
   "song": "Bài hát",
   "setAside": "Để riêng",
   "keep": "Tiếp tục chờ",
   "note": "Các lượt để riêng sẽ không được gửi, và một bản sao được giữ trên máy tính này. Sau đó hãy chỉnh đồng hồ của iPod.",
   "needsIpod": "Kết nối iPod để để riêng chúng."
  },
  "agent": {
   "waiting": "Đang chờ iPod",
   "sending": "Đang gửi lượt phát lên Last.fm…",
   "sent": "{n, plural, other {Đã gửi # lượt phát, {when}}}",
   "nothing": "Không có gì mới để gửi, {when}",
   "allSent": "Không có lượt phát mới: mọi thứ đã được gửi (kiểm tra {when})",
   "when": "{day, select, today {hôm nay lúc {time}} yesterday {hôm qua lúc {time}} other {{date} lúc {time}}}",
   "notSignedIn": "Đăng nhập Last.fm trong RockWheel",
   "signInAgain": "Last.fm yêu cầu đăng nhập lại",
   "network": "Không kết nối được Last.fm: sẽ thử lại sau",
   "dailyLimit": "Đã đạt giới hạn hằng ngày của Last.fm: phần còn lại gửi ngày mai",
   "noApi": "Bản dựng này không gửi được lên Last.fm",
   "failed": "Không gửi được: xem RockWheel",
   "sendNow": "Gửi ngay",
   "open": "Mở RockWheel…",
   "atLogin": "Khởi động khi đăng nhập",
   "quit": "Thoát",
   "notifySent": "{n, plural, other {Đã gửi # lượt phát lên Last.fm}}",
   "notifySignIn": "Last.fm yêu cầu đăng nhập lại: mở RockWheel",
   "notifyAllSent": "Không có lượt phát mới: mọi thứ đã được gửi lên Last.fm",
   "busy": "RockWheel đang làm việc với iPod: hãy thử lại sau một phút",
   "noIpod": "Không có iPod nào có RockWheel được kết nối",
   "unreadable": "Không đọc được nhật ký của iPod: hãy thử lại sau giây lát",
   "notAllowed": "macOS không cho RockWheel Last.fm đọc iPod: hãy cho phép trong Cài đặt hệ thống › Quyền riêng tư & Bảo mật › Tệp và thư mục › RockWheel Last.fm › Ổ đĩa di động",
   "notAllowedOld": "macOS không cho RockWheel Last.fm đọc iPod: hãy cho phép trong Tùy chọn Hệ thống › Bảo mật & Quyền riêng tư › Quyền riêng tư › Tệp và thư mục › RockWheel Last.fm › Ổ đĩa di động"
  }
 },
 "listenbrainz": {
  "send": "Gửi các bài tôi đã nghe lên ListenBrainz",
  "text": {
   "mac": "Khi bạn kết nối iPod có RockWheel, các bài hát nó đã phát sẽ được gửi vào tài khoản ListenBrainz của bạn. Khi tùy chọn này bật, RockWheel giữ một biểu tượng trên thanh menu.",
   "windows": "Khi bạn kết nối iPod có RockWheel, các bài hát nó đã phát sẽ được gửi vào tài khoản ListenBrainz của bạn. Khi tùy chọn này bật, RockWheel giữ một biểu tượng trong vùng thông báo.",
   "linux": "Send the songs your RockWheel iPod played to ListenBrainz, or import your past listens for Listening History."
  },
  "tokenLabel": "User token",
  "tokenHelp": "Copy your User Token from ListenBrainz Settings.",
  "openSettings": "Open ListenBrainz Settings",
  "showToken": "Show",
  "hideToken": "Hide",
  "serverLabel": "Server URL (optional)",
  "save": "Sign In",
  "saving": "Đang kiểm tra…",
  "cancel": "Hủy",
  "tokenRequired": "Enter your ListenBrainz user token.",
  "serverInvalid": "Enter a server URL starting with https:// or http://, or leave it blank.",
  "signInFailed": "Không đăng nhập được: {error}",
  "failed": "Không gửi được: {error}",
  "signedIn": "Đã đăng nhập là {name}",
  "signedInAt": "Đã đăng nhập là {name} ({by})",
  "signOut": "Đăng xuất khỏi ListenBrainz",
  "sendNow": "Gửi ngay",
  "sending": "Đang gửi lượt phát lên ListenBrainz…",
  "importButton": "Import History to iPod",
  "importing": "Importing listens…",
  "importingCount": "Importing listens… {n}",
  "imported": "Imported {n} listens ({total} tracks) to the iPod. Eject it to update Listening History.",
  "importedEmpty": "No listens from 2000 or later were found on this account.",
  "importFailed": "Importing history didn’t work: {error}",
  "needsIpod": "Connect a RockWheel iPod to send or import listens."
 },
 "appUpdate": {
  "available": "Đã có ứng dụng RockWheel {version}",
  "button": "Cập nhật",
  "downloading": "Đang tải bản cập nhật… {pct}%",
  "installing": "Đang cài bản cập nhật…",
  "failed": "Bản cập nhật chưa được cài. RockWheel vẫn như cũ.",
  "busy": "Hãy hoàn tất việc đang chạy, rồi bấm Cập nhật.",
  "moveFirst": "Trước hết hãy chuyển RockWheel vào thư mục Ứng dụng: ở chỗ hiện tại, nó không tự cập nhật được."
 },
 "aboutText": {
  "title": "RockWheel",
  "version": "Phiên bản ứng dụng {version}",
  "line": "{version} · {system}",
  "licence": "Phần mềm tự do: bạn có thể chia sẻ và sửa đổi theo Giấy phép Công cộng GNU, phiên bản 3 hoặc mới hơn. Mã nguồn của nó theo GPL phiên bản 2 hoặc mới hơn; ứng dụng được xây dựng với thư viện cửa sổ của Tauri, vốn theo Giấy phép Apache 2.0, nên toàn bộ ứng dụng theo phiên bản 3 hoặc mới hơn.",
  "network": "Khi mở, nó hỏi GitHub về phiên bản RockWheel mới nhất và phiên bản mới nhất của ứng dụng này. Nó chỉ tải về các tệp của phiên bản đó, và một phiên bản mới của ứng dụng khi bạn chọn Cập nhật. Bản thân RockWheel không gửi đi thông tin gì về bạn, máy tính này hay iPod của bạn. Khi bạn chọn Gửi nhật ký, nó lưu nhật ký của iPod thành một tệp zip trong Tải về và mở một email hoặc một issue trên GitHub có ghi chú của bạn, kiểu iPod, phiên bản RockWheel trên iPod và của ứng dụng này, cùng hệ điều hành của máy tính này. Bạn tự gửi đi. Khi bật “Gửi các bài tôi đã nghe lên Last.fm”, các bài iPod của bạn đã phát sẽ được gửi vào tài khoản Last.fm của bạn.",
  "close": "Đóng"
 },
 "system": {
  "prompt_check": "RockWheel muốn đọc ổ đĩa của iPod để xem nó khởi động firmware nào.",
  "prompt_install": "RockWheel muốn kiểm tra ổ đĩa của iPod và chuẩn bị để nó khởi động RockWheel.",
  "prompt_prepare": "RockWheel muốn chuẩn bị ổ đĩa của iPod để khởi động RockWheel.",
  "prompt_convert": "RockWheel muốn xóa ổ đĩa của iPod, định dạng cho Windows và chuẩn bị để khởi động RockWheel.",
  "prompt_admin_read": "RockWheel muốn đọc trực tiếp ổ đĩa của iPod.",
  "prompt_admin_prepare": "RockWheel muốn chuẩn bị ổ đĩa của iPod để khởi động RockWheel.",
  "prompt_admin_convert": "RockWheel muốn xóa ổ đĩa của iPod và định dạng cho Windows.",
  "picker_title": "Chọn thư mục phiên bản RockWheel, hoặc thư mục bản dựng có rockbox.zip",
  "aside_title": "Đổi tên thư mục .rockbox?",
  "aside_text": "Thư mục .rockbox trên iPod này không phải của RockWheel. Thư mục sẽ được đổi tên thành .rockbox-old- kèm ngày hôm nay và vẫn nằm trên iPod. Cài đặt và cơ sở dữ liệu trong đó sẽ không được chuyển sang RockWheel.",
  "aside_rename": "Đổi tên và cài đặt",
  "aside_cancel": "Hủy",
  "plist_apple_events": "RockWheel đọc thư mục danh sách phát của bạn từ Nhạc để hiển thị chúng trên iPod.",
  "plist_removable_volumes": "RockWheel đọc phiên bản firmware của nó đang có trên iPod của bạn.",
  "menu_about": "Giới thiệu về RockWheel",
  "menu_services": "Dịch vụ",
  "menu_hide": "Ẩn RockWheel",
  "menu_hide_others": "Ẩn ứng dụng khác",
  "menu_show_all": "Hiển thị tất cả",
  "menu_quit": "Thoát RockWheel",
  "menu_file": "Tệp",
  "menu_close_window": "Đóng cửa sổ",
  "menu_edit": "Sửa",
  "menu_undo": "Hoàn tác",
  "menu_redo": "Làm lại",
  "menu_cut": "Cắt",
  "menu_copy": "Sao chép",
  "menu_paste": "Dán",
  "menu_select_all": "Chọn tất cả",
  "menu_view": "Xem",
  "menu_fullscreen": "Vào chế độ toàn màn hình",
  "menu_window": "Cửa sổ",
  "menu_minimize": "Thu nhỏ",
  "menu_zoom": "Phóng to/Thu nhỏ",
  "menu_help": "Trợ giúp",
  "menu_send_logs": "Gửi nhật ký iPod…",
  "prompt_remove": "RockWheel muốn gỡ trình khởi động của nó khỏi ổ đĩa iPod của bạn."
 },
 "eject": {
  "button": "Đẩy iPod ra",
  "label": "Đẩy iPod ra",
  "ejecting": {
   "mac": "Đang đẩy ra…",
   "windows": "Đang tháo an toàn…"
  },
  "head": {
   "mac": "iPod đã được đẩy ra",
   "windows": "iPod đã được tháo an toàn"
  },
  "text": "Bạn có thể rút iPod ra ngay. RockWheel cập nhật thư viện khi khởi động, trong lúc thanh tiến trình chạy.",
  "textPlain": "Bạn có thể rút iPod ra ngay.",
  "busy": {
   "mac": "{pid, select, none {{by} đang dùng iPod nên chưa đẩy ra được. Hãy thoát ứng dụng đó, hoặc đợi một chút, rồi thử lại.} other {{by} (PID {pid}) đang dùng iPod nên chưa đẩy ra được. Hãy thoát ứng dụng đó, hoặc đợi một chút, rồi thử lại.}}",
   "windows": "{pid, select, none {{by} đang dùng iPod nên chưa tháo an toàn được. Hãy thoát ứng dụng đó, hoặc đợi một chút, rồi thử lại.} other {{by} (PID {pid}) đang dùng iPod nên chưa tháo an toàn được. Hãy thoát ứng dụng đó, hoặc đợi một chút, rồi thử lại.}}"
  },
  "busyUnknown": {
   "mac": "Có thứ gì đó đang dùng iPod nên chưa đẩy ra được. Hãy đóng mọi cửa sổ đang mở trên iPod, đợi một chút rồi thử lại.",
   "windows": "Có thứ gì đó đang dùng iPod nên chưa tháo an toàn được. Hãy đóng mọi cửa sổ đang mở trên iPod, đợi một chút rồi thử lại."
  },
  "failed": {
   "mac": "Không đẩy iPod ra được: {error}",
   "windows": "Không tháo iPod an toàn được: {error}"
  }
 },
 "digitGroup": "1.234 12.345",
 "modelClassic": "iPod classic",
 "classicMacText": {
  "windows": "RockWheel cần định dạng Windows (FAT32). Chuyển sang định dạng này sẽ xóa mọi thứ trên iPod; khi RockWheel đã được cài, đồng bộ với iTunes sẽ đưa nhạc của bạn trở lại.",
  "linux": "RockWheel cần định dạng Windows (FAT32). Chuyển sang định dạng này sẽ xóa mọi thứ trên iPod; khi RockWheel đã được cài, đồng bộ với Finder trên Mac hoặc iTunes trên PC sẽ đưa nhạc của bạn trở lại."
 },
 "misplacedHead": "Ổ nhạc của iPod này không nằm ở chỗ iPod classic cần",
 "misplacedText": "RockWheel chỉ khởi động từ chỗ Apple đặt ổ đĩa. Định dạng lại ở đó sẽ xóa mọi thứ trên iPod.",
 "diskModeHead": "Trước tiên hãy khởi động iPod ở chế độ ổ đĩa của Apple",
 "diskModeText": "Tắt iPod (giữ Play). Bật lên và ngay lập tức giữ nút giữa và Play cho đến khi màn hình chế độ ổ đĩa hiện ra. Sau đó kết nối nó.",
 "unfinishedHead": "Việc chuyển iPod sang định dạng Windows chưa hoàn tất",
 "unfinishedText": "RockWheel có thể làm lại; việc này xóa iPod. Đừng định dạng nó trong Windows.",
 "versionAsk": {
  "head": "RockWheel không đọc được iPod này có phần mềm Apple nào",
  "text": "Trên iPod, mở Cài đặt › Giới thiệu. Dòng Phiên bản phải ghi {needs}.",
  "yes": "Ghi {needs}"
 },
 "bootloaderReplace": "Trình khởi động của RockWheel thay cho trình của Rockbox: nó khởi động yên lặng, và Hold khởi động phần mềm của Apple.",
 "bootloaderReplaceLater": "Trình khởi động của Rockbox, nếu iPod có, sẽ vẫn ở đó cho đến khi bạn chọn “Cài lại trình khởi động…” sau khi các tệp được chép xong. Trình của RockWheel khởi động yên lặng, và Hold khởi động phần mềm của Apple.",
 "reinstall": {
  "button": "Cài lại trình khởi động…"
 },
 "remove": {
  "button": "Gỡ RockWheel…",
  "head": "Gỡ RockWheel khỏi iPod này?",
  "text": {
   "mac": "iPod sẽ lại khởi động phần mềm của Apple. Nhạc của bạn vẫn còn. Thư mục của RockWheel cũng còn: hãy xóa nó trong Finder nếu muốn.",
   "windows": "iPod sẽ lại khởi động phần mềm của Apple. Nhạc của bạn vẫn còn. Thư mục của RockWheel cũng còn: hãy xóa nó trong File Explorer nếu muốn.",
   "linux": "iPod sẽ lại khởi động phần mềm của Apple. Nhạc của bạn vẫn còn. Thư mục của RockWheel cũng còn: hãy xóa nó trong trình quản lý tệp nếu muốn."
  },
  "go": "Gỡ",
  "done": "Đã gỡ RockWheel",
  "doneText": "Từ giờ iPod khởi động phần mềm của Apple. Nhạc của bạn vẫn ở trên đó."
 },
 "dfu": {
  "head": "Đưa iPod vào chế độ cập nhật",
  "why": "Trình khởi động của RockWheel đi vào bộ nhớ riêng của iPod, bên cạnh phần mềm của Apple.",
  "whyRemove": "Trình khởi động của RockWheel được gỡ khỏi bộ nhớ riêng của iPod, và phần mềm của Apple khởi động như trước.",
  "steps": [
   "Giữ iPod được kết nối.",
   "Gạt công tắc Hold bật, rồi tắt.",
   "Nhấn và giữ Menu và nút giữa. Sau khoảng 6 giây iPod khởi động lại.",
   "Tiếp tục giữ thêm khoảng 8 giây, đến khi màn hình vẫn đen. Rồi thả ra."
  ],
  "waiting": "Đang chờ iPod ở chế độ cập nhật…",
  "release": "Thả các nút ra.",
  "sending": "Đang gửi trình khởi động của RockWheel",
  "sendingRemove": "Đang gỡ trình khởi động của RockWheel",
  "listen": "Bạn sẽ nghe một tiếng bíp cao ngắn, rồi hai tiếng bíp, trầm và cao, và iPod khởi động lại.",
  "restarting": "iPod đang khởi động lại",
  "done": "Đã cài trình khởi động của RockWheel",
  "linuxAsk": "Hệ thống hỏi mật khẩu của bạn một lần, để RockWheel có thể dùng chế độ cập nhật của iPod cho đến khi máy tính này khởi động lại.",
  "refused": "iPod không nhận trình khởi động, và nó khởi động như trước. Bạn nghe một tiếng trầm, hay hai?",
  "oneTone": "Một tiếng",
  "twoTones": "Hai tiếng",
  "refusedOne": "Không có gì thay đổi. Giữ Menu và nút giữa cho đến khi iPod khởi động lại, rồi thử lại.",
  "refusedTwo": "Bộ nhớ của iPod không còn chỗ cho nó. Hãy gửi nhật ký; không có gì thay đổi.",
  "outcomes": {
   "taken_over": {
    "mac": "Máy Mac của bạn đã chiếm iPod trước. Một lúc sau khi iPod vào chế độ cập nhật, macOS nạp phần mềm khôi phục của Apple vào nó, và khi đó RockWheel không dùng được nó. Không có gì thay đổi. Giữ Menu và nút giữa cho đến khi iPod khởi động lại, rồi thử lại.",
    "windows": "Máy PC của bạn đã chiếm iPod trước. Một lúc sau khi iPod vào chế độ cập nhật, Windows nạp phần mềm khôi phục của Apple vào nó, và khi đó RockWheel không dùng được nó. Không có gì thay đổi. Giữ Menu và nút giữa cho đến khi iPod khởi động lại, rồi thử lại."
   },
   "not_sent": "Trình khởi động không đến được iPod. Không có gì thay đổi. Giữ Menu và nút giữa cho đến khi iPod khởi động lại, rồi thử lại.",
   "damaged": "Bộ nhớ khởi động của iPod có thể bị hỏng. Hãy khôi phục nó trong Finder hoặc iTunes: việc này xóa nó. Nhạc của bạn sẽ trở lại khi đồng bộ.",
   "no_return": "iPod chưa trở lại. Nếu màn hình của nó hiện RockWheel, trình khởi động đã được cài: hãy chọn Đồng bộ trên đó, hoặc đặt Cài đặt › Kết nối › USB thành Đồng bộ.",
   "no_device": "iPod không xuất hiện ở chế độ cập nhật. Hãy thử lại các bước.",
   "driver_missing": "Windows không có trình điều khiển cho chế độ cập nhật của iPod. Hãy cài iTunes từ trang web của Apple, rồi thử lại.",
   "permission": "RockWheel không được phép dùng chế độ cập nhật của iPod.",
   "several_devices": "Có nhiều hơn một thiết bị ở chế độ cập nhật. Chỉ để iPod này được kết nối, rồi thử lại.",
   "other_ipod": "Đang có một iPod khác được kết nối, nên chưa có gì được gửi. Chỉ để iPod này được kết nối, rồi thử lại.",
   "wrong_image": "Trình khởi động trong các tệp này không phải loại mà RockWheel này gửi. Không có gì thay đổi."
  }
 }
});
