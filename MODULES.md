# Kiến trúc module — DMP Multi Zalo

## Rust (`src-tauri/src/`)
| Module | Trách nhiệm | Sửa ở đâu khi lỗi |
|---|---|---|
| `lib.rs` | Đăng ký Tauri command, khởi tạo app/scheduler/bridge | Thêm command mới, wiring |
| `db.rs` | Mở SQLite, schema, audit/log, dashboard | Schema/migration |
| `db/accounts.rs` | CRUD tài khoản (giới hạn 50), trạng thái | Tài khoản |
| `db/groups.rs` | Nhóm/bạn bè, CSV import/export | Nhóm, thẻ, CSV |
| `db/templates.rs` | Mẫu tin | Mẫu tin |
| `db/campaigns.rs` | Tạo campaign, chọn đối tượng, duyệt, retry, rate-limit count, nhật ký | Campaign/duyệt |
| `db/dm_reply.rs` | Muse/AI trả lời DM cá nhân: cấu hình theo tài khoản, nháp, chống trùng, rate-limit |
| `db/settings.rs` | Đọc/ghi settings key-value | Cài đặt |
| `queue.rs` | Hàng đợi gửi: giãn cách, giới hạn, chờ xác nhận thủ công | Gửi tin |
| `scheduler.rs` | Quét campaign hẹn giờ tới hạn | Hẹn giờ |
| `zalo.rs` | Cửa sổ Zalo Web profile cách ly từng tài khoản (QR) | Đăng nhập/phiên |
| `ai.rs` | Soạn nháp AI (endpoint OpenAI-compatible) | AI |
| `bridge.rs` | HTTP API local cho Muse (Bearer token, luôn chờ duyệt) | Cầu nối Muse |
| `settings.rs` | Gom Settings cho UI | Hiển thị cài đặt |
| `secrets.rs` | Keyring/Windows Credential Manager | Token/API key |
| `models.rs` | Struct dùng chung, render template, check spam | Kiểu dữ liệu |

## MCP (`mcp/`)
`dmp-multi-zalo-mcp.mjs` — MCP server stdio bọc bridge API.
Tools: health, list_*, create_campaign_draft (luôn chờ duyệt), ai_draft, list_dm_reply_requests, submit_dm_reply_draft (chỉ gửi nháp, không gửi Zalo).
Không có tool duyệt/gửi. Cấu hình mẫu: `mcp/mcp-config.example.json`.

## Frontend (`src/`)
| Thư mục | Nội dung |
|---|---|
| `App.tsx` | Khung layout, sidebar, banner hàng đợi, refresh dữ liệu |
| `pages/` | Home, Accounts, Groups, Templates, Campaigns, PersonalPosts, PersonalReplies, GroupAdmin, AiPanel, Logs, SettingsPanel |
| `components/shared.ts` | Nhãn trạng thái tiếng Việt, helper thẻ, type dùng chung |
| `api.ts` + `services/` | Gọi Tauri command; `services/demo.ts` dữ liệu mẫu cho preview `?demo=1` |
| `types.ts` | Type khớp models.rs |
| `styles.css` | Tông than chì/cam |

## Installer (`installer/`)
Rust exe tự giải nén: cài vào `%LOCALAPPDATA%\DMP Multi Zalo`, tạo shortcut
Desktop + Start Menu, mở app. Payload zip nhúng trong exe khi đóng gói.

## Quy tắc an toàn không được phá
- Campaign từ Muse/MCP luôn `pending_approval`; không thêm endpoint/tool duyệt-gửi vào bridge/MCP.
- Nhóm `excluded` không bao giờ nhận campaign.
- Không lưu mật khẩu Zalo; token/API key chỉ ở Credential Manager.
- Hàng đợi chờ xác nhận thủ công từng đối tượng (không giả lập gửi tự động).
