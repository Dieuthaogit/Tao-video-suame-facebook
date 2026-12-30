---
name: viet-bai-dang-video
description: Viết bài ngắn (70 đến 150 từ) đăng kèm một video sữa mẹ đã duyệt lên trang cá nhân Facebook của chị Thảo. Dùng khi chị nói "viết mô tả video", "viết bài đăng kèm", "caption cho video", hoặc khi có video sữa mẹ sắp hẹn giờ mà chưa có bài. Không dùng cho bài Facebook dài không có video (skill soan-bai-sua-me).
---

# Viết bài đăng kèm video

Đầu vào: lời video chị đã duyệt. Đầu ra: bài ngắn để chị duyệt. Skill không đăng.

## Các bước

1. Đọc lời video. Bài chỉ dùng kiến thức có trong lời đó, vì lời đã được tra nguồn và chị đã duyệt. Muốn thêm ý mới thì tra nguồn và báo chị.
2. Viết theo thứ tự:
   - **Mở:** câu các mẹ hay nghe hoặc hay lo, đọc lên thấy mình trong đó.
   - **Trả lời:** 1 đến 2 đoạn, chọn 2 đến 3 ý chính. Không chép lại cả 4 ý, phần còn lại để video nói.
   - **Đi khám:** dấu hiệu cụ thể. Giữ câu này kể cả khi bài ngắn.
   - **Mời kể:** một câu hỏi dễ trả lời, kết bằng "kể mình nghe với!".
   - **Hashtag:** `#easynuoiconsuame #nghelambome`, thêm tối đa 2 cái theo chủ đề. Chị đã bỏ `#nuoiconbangsuame`.
3. Giọng: "mình" với "các mẹ", đoạn 1 đến 3 câu, được dùng vài chữ "ko" như chị hay viết. Không cần emoji.
4. Kiểm: `python3 scripts/kiem_bai.py bai.md`. Nhiều bài thì ngăn bằng dòng `===`. Sửa đến khi ĐẠT.
5. Gửi chị duyệt từng bài. Chị sửa chữ nào thì giữ đúng chữ đó.

Không viết kiểu chữa bệnh, không nhắc Viba, không bịa trải nghiệm của chị. Muốn có chuyện riêng của chị thì hỏi chị kể, đừng tự viết.
