---
name: hen-gio-facebook
description: Hẹn giờ video đã duyệt lên trang cá nhân Facebook của chị Thảo qua Chrome trên máy chị, có bước kiểm trước và kiểm sau. Dùng khi chị nói "hẹn giờ video", "lên lịch trên Facebook", "đăng video lên trang cá nhân". Chỉ chạy khi chị đã duyệt video, bài đăng và cho dùng trình duyệt.
---

# Hẹn giờ lên trang cá nhân

Đây là việc đăng công khai dưới tên chị, nên bấm sai là các mẹ thấy ngay. Trước đây có 1 bài bị bấm lệch và đăng luôn. Các bước dưới đây để tránh lặp lại.

## Điều kiện

- Chị đã duyệt video và bài đăng của từng ngày, và đồng ý cho dùng Chrome của chị cho loạt này.
- Chrome trên máy chị đã đăng nhập Facebook. Không hỏi, không nhập, không lưu mật khẩu. Gặp trang đăng nhập hoặc mã xác minh thì dừng và nhờ chị.
- Facebook không cho công cụ ngoài đăng lên trang cá nhân, và thao tác tự động có rủi ro bị hạn chế tài khoản. Chị đã biết điều này. Thấy cảnh báo lạ thì dừng ngay và báo chị.

## Các bước

1. **Kiểm trước.** Lập `lo-dang.csv` rồi chạy `python3 scripts/kiem_truoc_hen.py lo-dang.csv`. Dòng nào DỪNG thì không hẹn.
2. **Xem lịch đang có** trong Facebook. Ô giờ đó đã có bài thì dừng, xếp lại lịch.
3. **Loạt mới thì hẹn thử 1 video**, chờ lên đúng rồi mới hẹn tiếp. Các bài sau làm từng bài một.
4. Tạo bài, tải video, dán bài đăng, chọn Công khai, mở phần lên lịch, nhập ngày và giờ.
5. **Dừng lại đọc màn hình trước khi bấm nút cuối.** Đối chiếu đủ 5 thứ với dòng trong `lo-dang.csv`: đúng trang cá nhân của chị, đúng video, đúng chữ đầu và hashtag, đúng ngày, đúng giờ. Nút cuối phải là nút lên lịch, không phải nút Đăng. Không chắc thì không bấm.
6. **Kiểm sau.** Mở lại lịch trong Facebook, thấy bài đúng ô ngày giờ mới tính là xong.
7. **Sau giờ đăng khoảng 10 phút** xem bài đã lên chưa, rồi báo chị và ghi nhật ký.

Bấm nhầm thành đăng ngay thì báo chị liền và hỏi chị giữ hay gỡ. Không tự xóa bài.

## Đã biết

- Facebook tự chuyển video thành thước phim (Reels). Mục chia sẻ lên tin có thể đang bật sẵn, đừng tự đổi, chỉ báo chị.
- Tải lên qua trình duyệt cần bản video dưới 10 MB.
- Máy chị, Chrome và ứng dụng Claude phải mở lúc hẹn giờ.
- Chưa rõ Facebook cho hẹn trước tối đa bao lâu. Bị từ chối ngày xa thì báo chị, hẹn phần gần trước.
