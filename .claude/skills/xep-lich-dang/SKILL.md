---
name: xep-lich-dang
description: Xếp ngày giờ đăng cho loạt video sữa mẹ trên trang cá nhân của chị Thảo, không trùng các bài khác. Dùng khi chị nói "lên lịch", "xếp lịch đăng", "đổi giờ đăng", hoặc khi có video đã duyệt chưa có ngày. Chỉ ra bảng lịch, không hẹn giờ trên Facebook (việc đó là skill hen-gio-facebook).
---

# Xếp lịch đăng video

Chị đã chốt: 3 video mỗi tuần, đăng buổi sáng hoặc chiều, không đăng tối, không trùng bài khác. Lịch đang dùng là thứ 3, 5, 7 lúc 15:30.

## Các bước

1. **Gom lịch bận** vào `lich-ban.csv` (cột `noi,ngay,gio,noi_dung,chu_de`). Lấy từ nhật ký tháng này trong second-brain, đọc từ dưới lên vì dòng mới thay dòng cũ. Gồm trang cá nhân (bài sữa mẹ, thực dược), Fanpage và TikTok. Nếu mở được lịch trong Facebook thì đối chiếu, vì lịch thật hay khác nhật ký.
2. **Ghi danh sách video** vào `video.txt`, mỗi dòng một video, theo thứ tự đăng.
3. **Chạy:** `python3 scripts/xep_lich.py lich-ban.csv video.txt --tu 2027-01-02`. Bài cùng trang cách nhau ít nhất 60 phút, kênh khác cách ít nhất 30 phút. Giờ đầu tiên trống cho mọi ngày được chọn.
4. **Xem trùng chủ đề.** Script báo khi cùng một chủ đề lên bài chữ và video cách nhau dưới 4 ngày, nếu có số chủ đề ở hai tệp. Giờ không trùng nhưng các mẹ vẫn thấy bài lặp.
5. **Gửi chị bảng lịch** và các lịch đã đối chiếu, ghi ngày của từng nguồn. Chưa có số liệu người xem để nói giờ nào tốt hơn, nên đừng nói là giờ vàng.

Ví dụ `lich-ban.csv`:

```csv
noi,ngay,gio,noi_dung,chu_de
trang-ca-nhan,2026-12-30,14:15,bài sữa mẹ,2
trang-ca-nhan,"T3,T5,T7@2027-01-05..2027-01-19",11:15,thực dược,
tiktok,hang-ngay,10:00,clip livestream,
```

Chị đổi ngày, giờ hay số bài mỗi tuần thì dùng `--thu`, `--gio`, rồi ghi quyết định mới vào nhật ký.
