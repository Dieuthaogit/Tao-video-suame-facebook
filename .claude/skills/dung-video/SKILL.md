---
name: dung-video
description: Dựng video hoạt hình sữa mẹ dọc 1080x1920 theo mẫu bản 8 từ lời chị Thảo đã duyệt. Dùng khi chị nói "dựng video", "làm video từ lời này", "sửa cảnh video", hoặc khi có lời đã duyệt chưa có video. Chưa có lời duyệt thì dùng viet-loi-video trước. Không đăng, không hẹn giờ.
---

# Dựng video từ lời đã duyệt

Đầu vào: một lời chị đã duyệt (tệp JSON của skill viet-loi-video) và ảnh chị cho cảnh kết. Đầu ra: một video mp4 để soát rồi gửi chị.

## Các bước

1. **Viết cảnh** vào `canh.js`, bắt đầu từ `mau/nguc-nho.js`. Mỗi dòng trong `loi` là một câu phụ đề và cần đúng một cảnh trong `quay`. Câu dài quá 10 từ thì tách.
2. **Xem thử** rồi mở ảnh ra nhìn từng khung:
   `node scripts/dung.mjs --canh canh.js --anh anh.jpg --loi loi.json --xem xem.png`
   Script dừng nếu chữ trên hình lệch lời đã duyệt dù một từ. Khi đó sửa cảnh, không sửa lời.
3. **Dựng:** cùng lệnh, thay `--xem xem.png` bằng `--ra video.mp4`. Khoảng 1 phút một video. Mặc định ra dưới 10 MB để tải lên qua trình duyệt.
4. **Soát** bằng skill soat-video rồi mới gửi chị.

Trên máy Windows của chị: chép `canh.js` và ảnh (đặt tên `anh-chi-thao.jpg`) vào `scripts/`, rồi chạy `dung.ps1 -Ra video.mp4 -Tam thu-muc-tam -Trang dung.html -Bit 1000k`. Cách này không tự so chữ với lời, nên phải đối chiếu bằng mắt.

## Cấu trúc một video

`CANH` gồm: 1 cảnh mở (`to:true`), 4 ý (`so:1` đến `so:4`), 1 phần đi khám (có `luu:LUU`), 1 phần kết có `KE()`, cuối cùng là `KET`. Giữ thứ tự này vì các mẹ đã quen, và script so chữ dựa vào nó.

| Cần | Dùng |
|---|---|
| Mẹ trong nhà, ban đêm, ngoài trời | `ME(phong,{om:true,kieu:'cuoi'})`, đổi `phong` thành `dem` hoặc `ngoaitroi` |
| Nét mặt mẹ | `kieu`: `lo`, `mo`, `cuoi`, `nhin` |
| Mặt bé lớn | `bemat(c,540,760,1.42,T,'doi')`: `ngu`, `mo`, `doi`, `khoc`, `no`, `cuoi` |
| Bố, bác sĩ | `bophim(...)`, thêm `bs:true` là bác sĩ |
| Đồ vật trên sổ | `SO_((c,t)=>...)` với `dongho`, `coc`, `ta`, `tuisua`, `nhietke`, `bangke` |
| Nhãn, con dấu, dấu hỏi, tim bay | `NH('chữ')`, `conDau(c,'KHÔNG',t)`, `hoi`, `timbay` |
| Đi khám, kết | `KHAM`, `KE()`, `KET` |

Hình cần mà chưa có thì vẽ thêm vào `scripts/hinh-them.js` cùng nét viền và bảng màu, rồi thử lại 1 video cũ để chắc không hỏng.

## Giữ đúng ý chị

- Ảnh chị chỉ ở cảnh kết, cắt tròn, không chỉnh mặt hay dáng. Không vẽ người có thể nhầm là chị.
- Hình phải đúng ý câu. Tránh vẽ ngực trần, vì Facebook xét gắt.
- Chưa cần giọng đọc. Nhạc nền do script tự tạo, không vướng bản quyền.
- Ảnh chị, `canh.js` và video không đưa lên repo vì repo công khai.
