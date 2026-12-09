# DMP Multi Zalo

Ứng dụng desktop Windows quản lý nhiều tài khoản Zalo (tối đa 50), nhóm/bạn bè,
campaign đăng bài có hàng đợi + giới hạn tốc độ + hẹn giờ, quản trị nhóm,
AI soạn bài và cầu nối Muse. Lõi **Tauri 2 + Rust**, giao diện React + TypeScript,
dữ liệu local SQLite. Đặc tả đã duyệt: xem `docs/` và file đặc tả gốc của dự án.

> Phiên bản hiện tại: **0.2.2** · Nhà phát triển: **PhuDong AI** · Mail: dmpaidev@gmail.com · Zalo: 0766771509

## Ảnh chụp màn hình
Ảnh chụp đã làm sạch dữ liệu riêng tư sẽ đặt tại `docs/screenshots/` (xem `docs/screenshots/README.md`). Không đăng ảnh chứa QR, token, hội thoại riêng hoặc dữ liệu khách hàng.

## Tính năng
- **Tài khoản:** CRUD, thẻ, màu, nhóm tài khoản, trạng thái; mỗi tài khoản mở
  giao diện Zalo từng tài khoản nhúng ngay trong app với profile cách ly (quét QR lần đầu, bấm tài khoản là vào thẳng khi phiên còn hiệu lực), ngủ đông/đăng xuất từng tài khoản để
  tiết kiệm RAM, giới hạn số phiên mở cùng lúc. Không lưu mật khẩu Zalo.
- **Nhóm & bạn bè:** CRUD local, tìm kiếm/lọc theo tài khoản/thẻ, nhập/xuất CSV,
  đánh dấu quan trọng/loại trừ khỏi campaign.
  *(Zalo không có API chính thức cho nick cá nhân nên danh sách quản lý local,
  chưa tự đồng bộ từ Zalo Web.)*
- **Mẫu tin:** biến `{{ten_nhom}}`, `{{ten}}`, `{{tai_khoan}}`.
- **Campaign:** chọn nhóm/bạn bè hoặc theo thẻ, hẹn giờ, giãn cách ngẫu nhiên,
  giới hạn tin/giờ + tin/ngày, tạm dừng/hủy/gửi lại mục lỗi, nhật ký từng tin.
  Campaign lớn (>20 đối tượng / theo thẻ) và campaign từ Muse vào hàng chờ duyệt.
- **Hàng đợi gửi:** mở phiên Zalo của tài khoản, hiện nội dung sẵn để dán/gửi,
  chờ xác nhận từng đối tượng. App **không** giả lập gửi tự động (không có API
  chính thức; tự động hóa DOM Zalo Web rất dễ vỡ và rủi ro khóa nick).
- **Quản trị nhóm:** nội quy, từ khóa spam + kiểm tra lọc spam, mẫu chào thành viên,
  ghi chú. (Cảnh báo local; không tự xóa tin/kick thành viên.)
- **AI soạn bài:** endpoint OpenAI-compatible cấu hình được; API key lưu trong
  Windows Credential Manager, không lưu trong database.
- **AI trả lời nhóm:** bật theo từng nhóm, persona/kiến thức/quy tắc, kích hoạt
  Admin/@Admin/câu hỏi; quét tay hoặc **tự quét tin mỗi 10 giây** khi đang mở
  đúng nhóm trong Zalo nhúng (ẩn/đăng xuất/chưa mở đúng nhóm thì tạm dừng,
  không popup, chống trùng). Mặc định nháp chờ duyệt; tự gửi là lựa chọn riêng.
- **Muse trả lời tin nhắn cá nhân (DM):** bật theo từng tài khoản,
  persona/kiến thức/quy tắc/danh sách chặn, tự quét mỗi 10 giây khi đang mở
  đúng DM trong Zalo nhúng (ẩn/tắt app/chưa mở đúng DM thì tạm dừng, chống
  trùng, bỏ qua tin của chính mình và cuộc trò chuyện nhóm). Nguồn soạn:
  Muse đã đăng nhập gửi nháp qua cầu nối local/MCP (`list_dm_reply_requests`
  + `submit_dm_reply_draft`) hoặc AI API trong Cài đặt. Mặc định nháp chờ
  duyệt; tự gửi là lựa chọn riêng kèm cooldown + giới hạn giờ/ngày + nhật ký.
- **Thông báo tin đến từng tài khoản:** badge chưa đọc, toast trong app và tắt tiếng riêng từng tài khoản; chỉ quét phiên/hội thoại đang mở trong Zalo nhúng.
- **Đăng bài Zalo cá nhân:** soạn chữ/ảnh, hẹn giờ, duyệt trước khi đăng; app mở
  đúng tài khoản nhúng và điền ô soạn bài, người dùng bấm Đăng (tự đăng chỉ khi
  bật rõ ràng cho từng bài). Nhật ký ghi kết quả/lỗi.
- **Muse bridge:** HTTP API local `127.0.0.1` + Bearer token — Muse đọc dữ liệu,
  soạn bài, tạo campaign vào hàng chờ duyệt. Xem `docs/CLAUDE-BRIDGE.md`.
  Panel "Mở Muse trợ lý" mở Muse cá nhân, không giả lập chat.

## Cài đặt 1-click (Windows, khuyên dùng)
Tải `DMP-Multi-Zalo-Setup-0.2.2.exe`, nhấp đúp: app tự cài vào
`%LOCALAPPDATA%\DMP Multi Zalo`, tạo shortcut Desktop + Start Menu và mở app.
Không cần Node/Rust, không cần chạy server localhost (frontend đã nhúng trong exe).
Windows 11 có sẵn WebView2; Windows 10 cần WebView2 Runtime của Microsoft.

## MCP cho Muse
Xem `mcp/README-MCP.md` + `mcp/mcp-config.example.json`. Campaign tạo qua MCP
luôn chờ chủ app duyệt, không tự gửi.

## Kiến trúc module
Xem `MODULES.md`.

## Chạy thử từ mã nguồn (Windows)
Yêu cầu: Windows 10/11 64-bit, [Node.js 20+](https://nodejs.org),
[Rust stable](https://rustup.rs) (MSVC), WebView2 (có sẵn trên Windows 11;
Windows 10 app cài sẽ tải bootstrapper khi đóng gói).

```powershell
npm install
npm run tauri dev
```

Lần đầu: thêm tài khoản → bấm **Mở Zalo** → quét mã bằng app Zalo trên điện thoại. Các lần sau bấm vào tài khoản ở thanh bên/tab Zalo (nhúng) là mở thẳng, không quét QR lại trừ khi phiên hết hạn hoặc đã Đăng xuất.
Mỗi tài khoản một profile riêng nên đăng nhập được nhiều nick cùng lúc.

## Đóng gói installer Windows
```powershell
npm install
npm run tauri build
```
Installer NSIS/MSI nằm ở `src-tauri/target/release/bundle/`.
Gỡ cài đặt không tự xóa dữ liệu người dùng (SQLite + profile Zalo trong
`%APPDATA%\vn.dmp.multizalo\`).

## Kiểm thử
```powershell
npm run build                 # TypeScript + Vite
cd src-tauri; cargo test      # unit test logic DB/hàng đợi/CSV/spam
```

## Dữ liệu & bảo mật
- SQLite: `%APPDATA%\vn.dmp.multizalo\dmp-multi-zalo.db`
- Profile Zalo từng tài khoản: `%APPDATA%\vn.dmp.multizalo\profiles\<account-id>\`
- API key AI + token Muse bridge: Windows Credential Manager (DPAPI).
- Không lưu mật khẩu Zalo; không bypass captcha/xác minh của Zalo.
- Gửi hàng loạt có rủi ro bị Zalo hạn chế nick — giữ giãn cách và giới hạn
  ở mức an toàn, ưu tiên nội dung có giá trị cho cộng đồng.

## Giới hạn đã biết của MVP
- Chưa tự đồng bộ danh sách nhóm/bạn bè từ Zalo Web (thêm tay/CSV).
- Chưa gửi tự động hoàn toàn: hàng đợi chờ xác nhận gửi từng đối tượng.
- Chưa tự chào thành viên mới / tự xử lý spam trong Zalo (chỉ cấu hình + cảnh báo).
- Tự ngủ đông theo thời gian và chạy nền khay hệ thống: chưa làm (đóng cửa sổ
  Zalo = ngủ đông thủ công; hẹn giờ chạy khi app đang mở).


## Kiến trúc
Xem `docs/ARCHITECTURE.md` và `MODULES.md`. Tóm tắt: React/TypeScript UI → Tauri commands → Rust modules (`db`, `queue`, `scheduler`, `zalo`, `ai`, `bridge`, `secrets`) → SQLite local, Windows Credential Manager và profile Zalo Web cách ly từng tài khoản.

## An toàn & giới hạn
- Zalo cá nhân không có API/webhook chính thức cho quản lý đa tài khoản/báo tin mới; app chỉ đọc nội dung đang hiển thị trong Zalo nhúng khi app và phiên tài khoản đang mở. Tắt app thì tự quét/thông báo dừng.
- AI/Muse mặc định soạn nháp chờ duyệt. Tự gửi chỉ khi người dùng bật rõ ràng kèm giới hạn/cooldown/nhật ký.
- Campaign từ Muse/MCP luôn chờ duyệt; bridge/MCP không có endpoint/tool duyệt-gửi để bypass chủ app.
- Không lưu mật khẩu Zalo, không bypass captcha/xác minh. Token/API key lưu trong Windows Credential Manager, không commit vào repo.
- Gửi hàng loạt quá nhanh có rủi ro bị Zalo hạn chế tài khoản; hãy giữ giãn cách/giới hạn an toàn và tuân thủ điều khoản của Zalo.
- Bản phát hành hiện dùng chữ ký tự ký PhuDong AI nên Windows có thể cảnh báo nhà phát hành chưa xác minh; kiểm tra SHA-256 kèm bản phát hành trước khi chạy.

## Phát hành
Xem `docs/RELEASE.md` và `docs/signing/SIGNING.md`. `installer/payload.zip`, installer `.exe`, chứng thư/khóa ký, database và profile Zalo là artifact local, không commit lên GitHub.

## Giấy phép
Proprietary — All rights reserved. Xem `LICENSE`.

## Liên hệ
PhuDong AI — Mail: dmpaidev@gmail.com — Zalo: 0766771509
