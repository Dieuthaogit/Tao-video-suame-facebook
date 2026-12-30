---
name: soat-video
description: Soát video sữa mẹ đã dựng (khung, độ dài, dung lượng, tiếng, độ tươi màu, chữ, hình) trước khi gửi chị Thảo duyệt. Dùng sau mỗi lần dựng hoặc sửa video, hoặc khi chị nói "kiểm tra video", "soát video", "video này ổn chưa". Chỉ đọc, không sửa video.
---

# Soát video trước khi gửi chị

## Các bước

1. Chạy `python3 scripts/soat_video.py thu-muc-anh video-*.mp4`. Script báo ĐẠT hoặc SỬA và tạo một tờ ảnh mỗi video (2 giây một khung).
2. Mở từng tờ ảnh và xem bằng mắt. Script không đọc được chữ và không hiểu hình, nên phần này bắt buộc:
   - Chữ không tràn khung, không che mặt, đúng dấu, khớp lời chị đã duyệt.
   - Có số 1 đến 4 và tiêu đề ý trên thẻ nền kem.
   - Giây đầu có hình lớn, dễ hiểu: mẹ, bé hoặc đúng đồ vật của câu mở. Bàn tay, tư thế bú không sai.
   - Chân video có câu "Từ hoang mang đến bình an làm mẹ" và tên chị.
   - Không có ảnh chị ở đầu video. Ảnh chị chỉ ở cảnh kết 3 giây.
   - Cảnh "khi nào đi khám" có dòng "không thay lời khám của bác sĩ".
   - Hình có vẽ ngực: báo riêng cho chị vì Facebook có thể xét gắt.
3. Có lỗi thì trả về bước dựng, dựng lại rồi soát lại từ đầu.
4. Gửi chị bảng kết quả kèm video. Nói rõ là chưa nghe được nhạc và chưa xem chuyển động, nhờ chị nghe và xem hai phần này.

## Vì sao có mốc màu

Chị từng chê một bản đúng màu thương hiệu nhưng "hơi nhạt". Bản đó đo được 0,0% điểm ảnh rực, còn các bản chị duyệt đo từ 2,3% trở lên. Script báo lỗi khi dưới 1%. Mốc này rút từ ít video, nên chị khen chê khác thì sửa lại mốc.

Màu nền: kem #FCF8F2, vàng #E8D987, be #E7D9C1, xanh dương nhạt #A8C9F2, xanh xám #6E7566 (chỉ chữ và chi tiết nhỏ). Màu nhấn: cam san hô #F0705F.
