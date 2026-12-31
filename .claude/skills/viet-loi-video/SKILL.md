---
name: viet-loi-video
description: Viết lời (kịch bản chữ chạy) cho video hoạt hình sữa mẹ 30 giây đến 1 phút của chị Thảo, theo khuôn 4 ý đã duyệt. Dùng khi chị nói "viết lời video", "soạn lời cho 7 video", "làm video chủ đề số...", hoặc trước khi dựng bất kỳ video sữa mẹ nào. Không dùng cho bài Facebook dài (skill soan-bai-sua-me) hay bài ngắn đăng kèm video (skill viet-bai-dang-video).
---

# Viết lời video sữa mẹ

Đầu vào: số chủ đề trong Ngân hàng chủ đề, hoặc một câu hỏi. Đầu ra: lời đã qua kiểm, gửi chị duyệt. Việc của skill dừng ở đó, chưa dựng hình.

## Các bước

1. **Lấy chủ đề.** Đọc tab "Ngân hàng chủ đề" trong Google Sheet nội dung sữa mẹ của chị (tìm theo tên trong Drive, thư mục TÀI NGUYÊN SỮA MẸ, mục "6. Nội dung và giọng văn"). Chọn dòng "Chưa làm" chị nêu, hoặc dòng kế tiếp.
2. **Đọc bài cũ của chị về cùng chủ đề**, nếu có trong tài liệu "DANH SÁCH 17 MẪU BÀI VIẾT" trên Drive. Lấy tình huống và cách nói của chị, vì các mẹ theo dõi chị vì giọng đó.
3. **Tra kiến thức.** Mở `nguon.md` để biết cuốn nào có chủ đề này và chỗ nào không được dùng. Đọc mục liên quan trong "68 Ngộ nhận & Giác ngộ" và trong thư mục "5. Sách sữa khác" trên Drive, rồi mở ít nhất một trang chính thống (WHO, UNICEF, Bộ Y tế, CDC, NHS, HSE). Sách cho ý, trang chính thống xác nhận số liệu và lời khuyên sức khỏe. Chỉ ghi nguồn đã mở và đọc. Hai nguồn lệch nhau thì dùng mức an toàn hơn và báo chị chỗ lệch.
4. **Viết theo khuôn** dưới đây, lưu thành JSON.
5. **Kiểm:** `python3 scripts/kiem_loi.py loi.json`. Sửa đến khi ĐẠT. Script chỉ đếm và dò từ, không biết đúng sai về y khoa, nên bước 3 vẫn phải làm kỹ.
6. **Gửi chị duyệt** kèm nguồn và 1 đến 3 điểm cần chị xem kỹ. Chị nói rõ là duyệt lời thì mới chuyển sang dựng. Một chữ "ok" cho việc khác không tính là duyệt lời.

## Khuôn lời

| Phần | Cách viết |
|---|---|
| Tiêu đề | Câu hỏi các mẹ hay lo, 1 cụm từ viết HOA |
| Câu mở | Tình huống hoặc lời truyền miệng dạng câu hỏi, rồi trả lời luôn. 13 đến 23 từ |
| 4 ý | Mỗi ý có nhãn ngắn và 1 câu giải thích. Cả ý tối đa 25 từ |
| Đi khám | Dấu hiệu cụ thể nào thì gặp bác sĩ hoặc tư vấn sữa mẹ |
| Kết | Một câu hỏi mời các mẹ kể, thường kết bằng "kể mình nghe với nha!" |

Tổng 110 đến 140 từ, ra khoảng 45 đến 56 giây tính cả cảnh kết 3 giây.

```json
{"tieu_de": "Có nên cho bú theo GIỜ không?",
 "mo_dau": "Chưa đủ 3 tiếng, con đòi bú thì có cho không? Cho chứ các mẹ!",
 "y": [["Bú theo nhu cầu của con.", "WHO khuyên cho con bú khi con muốn, cả ngày lẫn đêm."],
       ["nhãn 2", "câu 2"], ["nhãn 3", "câu 3"], ["nhãn 4", "câu 4"]],
 "di_kham": "...", "ket": "...", "nguon": ["WHO: đường dẫn trang đã đọc"]}
```

## Giọng và giới hạn

- Xưng "mình", gọi "các mẹ", "mẹ". Câu như đang nói. Trong video viết đủ "không", không viết "ko", vì chữ hiện to trên hình.
- Không viết kiểu chữa bệnh, không bảo mẹ bỏ thuốc hay khỏi đi khám. Không làm mẹ dùng sữa công thức thấy tội lỗi.
- Bài cũ của chị có ý chưa tìm được nguồn chính thống thì không đưa vào lời, và nói cho chị biết.
- Không nhắc Viba. Không quảng cáo sữa công thức, bình, núm vú giả. Không kể chuyện riêng của mẹ khác.
- Không bịa trải nghiệm của chị hay số liệu.
