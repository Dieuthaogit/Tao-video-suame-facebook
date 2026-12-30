# Chạy thử 6 skill và agent trên dữ liệu cũ, 30/12/2026

Chỉ đọc: không đăng, không hẹn giờ, không sửa tệp gốc.

| Skill | Thử trên | Người đã làm | Skill làm | Kết quả |
|---|---|---|---|---|
| viet-loi-video | Chủ đề bú cụm | Bài chị tự viết, 13 ý | Trùng 9 ý, thêm câu khi nào đi khám và cách nhìn tã, cân nặng | Khá sát |
| viet-loi-video | Chủ đề bú đêm | Bài chị tự viết, 5 ý, kể chuyện | Trùng 1 ý, thêm an toàn khi ngủ và đi khám | Lệch nhiều, thiếu chất kể chuyện của chị |
| viet-bai-dang-video | 2 bài mới cho 2 chủ đề trên | Hai bài trên của chị, đều chưa có câu đi khám | 113 và 117 từ, đủ câu đi khám và hashtag | Đạt khuôn, giọng cần chị sửa |
| soat-video | Bản nháp chị chê "hơi nhạt" | Chị chê bằng mắt | Script báo lỗi, 0,0% điểm ảnh rực | Khớp |
| soat-video | Bản 3 (dòng ghi chú AI), bản 5 (ảnh đầu video), bản 7 (thiếu số thứ tự và câu thương hiệu) | Chị góp ý | Script cho qua, bước xem ảnh bằng mắt thấy cả 3 | Khớp nhờ bước xem mắt |
| soat-video | Bản 8 và 7 video | Chị duyệt | Script không báo lỗi | Khớp |
| xep-lich-dang | 7 video | Lịch chị duyệt | Ra cùng 7 ngày, cùng 15:30 | Khớp 7/7 |
| hen-gio-facebook | Lô 7 dòng đúng, 3 dòng cố ý sai (tệp giả) | Không có | Cho qua 7, chặn 3 | Chỉ thử bước kiểm trước |
| dung-video | Dựng lại video 3 từ mã cũ | Bản chị duyệt | Dài bằng nhau 49,3 giây, hình giống 99,3% (SSIM) | Khớp |
| dung-video | 1 video chủ đề bú cụm, lời chưa duyệt | Không có | 54 giây, 7,6 MB, qua bước soát | Chờ chị xem |

Script kiểm lời và kiểm bài cho đạt cả 7 lời và 8 bài chị đã duyệt, và chặn 2 bài cố ý đặt sai.

## Giới hạn

- Không phải thử mù. Người viết skill đã đọc bài và góp ý của chị trước khi thử, và các quy tắc soát rút từ chính các góp ý đó. Phép thử thật là chủ đề kế tiếp.
- Lịch và 7 lời, 8 bài đã duyệt do Claude soạn, chị duyệt. Chưa có bản chị tự làm để so.
- Số ý trùng do Claude tự đếm.
- Bước bấm trên Facebook chưa thử theo skill vì sẽ đụng trang thật.
- Mốc màu 1% rút từ 1 bản bị chê, còn ít.
- Cách dựng trên Windows (`dung.ps1`) giữ nguyên bản đang chạy trên máy chị, chưa chạy lại với trang `dung.html` mới.

## Chạy thử agent

Một lượt đủ 7 bước, khoảng 3 phút, không ghi hay đăng gì. Agent tìm ra 1 việc người chưa thấy: bài chữ và video cùng chủ đề lên trang cách nhau 75 phút. Sau lượt này đã sửa: xếp lịch báo trùng chủ đề, kiểm trước khi hẹn đọc được tệp nhiều bài.

Lượt thử chạy bằng một agent đóng vai theo tệp chỉ dẫn. Chốt chặn đã thử riêng 9 tình huống, chưa thử chung với agent thật.
