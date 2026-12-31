# Sách và tài liệu nguồn trên Drive

Tìm theo tên trong thư mục TÀI NGUYÊN SỮA MẸ của chị. Repo này công khai: không chép đường dẫn, ID Drive hay đoạn dài của sách vào đây.

## Thứ tự tin cậy

1. Trang chính thống đang có hiệu lực: Bộ Y tế, WHO, UNICEF, CDC, NHS, HSE, NICE, AAP.
2. "68 Ngộ nhận & Giác ngộ".
3. Thư mục "5. Sách sữa khác" dưới đây: dùng để tìm ý, tình huống, cách giải thích dễ hiểu.

Mọi con số, thời gian trữ sữa, thuốc, liều và dấu hiệu bệnh lấy từ sách đều phải có một trang ở mục 1 xác nhận. Không có thì bỏ ý đó và báo chị. Lý do: sách trong thư mục có cuốn đã cũ hoặc chỉ là quan điểm của người viết.

## Thư mục "5. Sách sữa khác"

| Tài liệu | Mở khi viết về | Lưu ý |
|---|---|---|
| Tổng hợp về sữa mẹ, Betibuti (tiếng Việt, 236 trang, 2015) | Hầu hết chủ đề, xem mục lục dưới | Đã cũ, nên kiểm lại mọi con số. Giọng chê sữa công thức khá nặng: không mang vào lời |
| Cẩm nang bổ sung vi chất cho trẻ bú mẹ hoàn toàn (tiếng Việt) | Sắt, kẽm, vitamin D | Không đưa liều vào video. Khuyến nghị mỗi nơi một khác, nên lời chỉ dừng ở "hỏi bác sĩ của con" |
| eBook sữa mẹ, vàng da (tiếng Việt, 11 trang) | Chỉ lấy ý bú sớm, bú thường xuyên, da tiếp da | **Không dùng** phần chê chiếu đèn, phần tắm nắng để chữa, và phần nói vàng da kéo dài 1 đến 2 tháng là bình thường. Xem mục Vàng da |
| Milk Matters, Maureen Minchin (tiếng Anh, 2015) | Ý nền về sữa mẹ và miễn dịch | Có nhiều giả thuyết riêng của tác giả. Chỉ dùng ý nào trang chính thống cũng nói |
| Bản dịch Milk Matters (dịch máy) | Tìm nhanh chỗ cần đọc | Dịch máy sai nhiều. Không trích, phải đối chiếu bản tiếng Anh |

### Mục lục Betibuti (số trang)

Sữa non 10-13 · sữa trước, sữa sau 16 · cơ chế tạo sữa 21 · khớp ngậm 46 · tư thế bú 49 · vắt sữa non trước sinh 61-64 · dinh dưỡng của mẹ 68-74 · chăm sóc bầu vú 78-88 · giấc ngủ 101 · dạ dày sơ sinh 110 · trớ 114 · tiêu chảy, táo bón 117 · trữ sữa 131 · kích sữa bằng máy 133 · mẹ bệnh, dùng thuốc 145 · viêm gan B 152 · lợi sữa 156 · vitamin D 158 · ăn dặm 169 · móng giò 191 · phân của bé 197 · bú đêm 200 · bố hỗ trợ 218.

### Đọc được tới đâu

`read_file_content` chỉ trả 80 trang đầu của một PDF, dù nhìn như đã đủ. Betibuti từ trang 81 phải tải tệp (dưới 10 MB) rồi chạy `pdftotext -layout`. Hai bản Milk Matters quá 10 MB nên chỉ đọc được phần đầu. Phần không mở được thì ghi "chưa đọc được", không viết theo trí nhớ.

## Vàng da

Video nào chạm tới vàng da phải mời các mẹ đưa con đi khám, và không nói chờ, tắm nắng hay bú thêm là đủ.

- NICE CG98: không dùng ánh nắng để điều trị. Vàng da trong 24 giờ đầu cần khám gấp. Kéo dài quá 14 ngày (bé đủ tháng) hoặc 21 ngày (bé dưới 37 tuần) cần kiểm tra. https://www.nice.org.uk/guidance/CG98/chapter/Recommendations
- NHS: đi cấp cứu nếu bé dưới 24 giờ tuổi bị vàng da, hoặc bé vàng da lừ đừ khó đánh thức, không bú, người mềm hoặc cứng, sốt từ 38°C, không có tã ướt, khó thở. Nước tiểu sẫm hoặc phân nhạt màu cũng cần khám sớm. https://www.nhs.uk/conditions/jaundice-newborn/

## Đã thử tra

- Chủ đề 17, bú đêm: Betibuti trang 200 cũng nói hormone tạo sữa cao hơn ban đêm và bú đêm giúp giữ sữa, khớp với lời nháp. Ý "mẹ cho bú ngủ nhiều hơn 40 đến 45 phút" chỉ dựa vào 1 nghiên cứu, chưa có trang chính thống xác nhận nên không dùng.
- Chủ đề 1, mẹ bầu: Betibuti trang 61 thêm ý vắt sữa non từ tuần 36. Chỉ nhắc kèm "hỏi bác sĩ hoặc nữ hộ sinh trước". Bệnh viện Cambridge (NHS) khuyên không làm nếu mẹ có nguy cơ sinh non, cổ tử cung ngắn, từng ra máu khi bầu, nhau bám thấp: https://www.cuh.nhs.uk/patient-information/antenatal-hand-expression-of-breast-milk-guidance/
