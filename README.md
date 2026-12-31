# Tao-video-suame-facebook

Các skill làm video sữa mẹ cho trang cá nhân Facebook của chị Thảo. Mỗi skill một việc, chạy theo thứ tự:

| Thứ tự | Skill | Việc | Chị duyệt |
|---|---|---|---|
| 1 | `viet-loi-video` | Viết lời 4 ý, tra nguồn | Duyệt lời |
| 2 | `dung-video` | Dựng hình theo mẫu bản 8, tự so chữ với lời đã duyệt | |
| 3 | `soat-video` | Soát khung, màu, tiếng, chữ, hình | Duyệt video |
| 4 | `viet-bai-dang-video` | Viết bài ngắn đăng kèm | Duyệt bài |
| 5 | `xep-lich-dang` | Chọn ngày giờ không trùng | |
| 6 | `hen-gio-facebook` | Kiểm trước, hẹn giờ, kiểm sau | Cho dùng Chrome |

Agent `tro-ly-video-sua-me` chạy liền các skill trong một lượt (trừ dựng video) rồi báo cáo 5 mục: khẩn, việc cần xử lý, tóm tắt, dòng chờ duyệt, cần hỏi. Agent chỉ đọc và đề xuất; `.claude/hooks/chi-doc.py` chặn lệnh khác.

Bài Facebook dài về sữa mẹ dùng skill `soan-bai-sua-me` của chị, không nằm trong repo này.

Repo này công khai. Không đưa vào đây mật khẩu, thông tin khách, ảnh riêng, bài chưa đăng hay đường dẫn tài liệu Drive.
