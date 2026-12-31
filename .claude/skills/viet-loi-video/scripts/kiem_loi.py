#!/usr/bin/env python3
"""Kiểm lời video sữa mẹ. Chỉ đọc. Dùng: python3 kiem_loi.py loi.json (1 lời hoặc danh sách lời)."""
import json, re, sys

CAM = ["viba", "chữa khỏi", "khỏi hẳn", "trị dứt", "dứt điểm", "cam kết", "100%", "không cần bác sĩ",
       "khỏi cần đi khám", "thay thuốc", "#nuoiconbangsuame"]
KHAM = re.compile(r"đi khám|bác sĩ|tư vấn sữa mẹ|cấp cứu", re.I)
TU_MOI_GIAY, CANH_KET = 2.63, 3  # đo từ 7 video đã duyệt, lệch dưới 1 giây


def kiem(v):
    loi, luu_y = [], []
    y = v.get("y", [])
    phan = [v.get("mo_dau", "")] + [f"{a} {b}" for a, b in y] + [v.get("di_kham", ""), v.get("ket", "")]
    n = len(" ".join(phan).split())
    giay = n / TU_MOI_GIAY + CANH_KET
    if not v.get("tieu_de", "").strip().endswith("?"):
        loi.append("tiêu đề chưa phải câu hỏi")
    hoa = [w for w in re.findall(r"\w+", v.get("tieu_de", "")) if len(w) > 1 and w.isupper()]
    if not 1 <= len(hoa) <= 3:
        loi.append("tiêu đề cần 1 cụm từ viết HOA")
    if "?" not in v.get("mo_dau", ""):
        loi.append("câu mở chưa có câu hỏi")
    if len(y) != 4:
        loi.append(f"có {len(y)} ý, mẫu cần 4")
    for i, (a, b) in enumerate(y, 1):
        k = len(f"{a} {b}".split())
        if k > 25:
            loi.append(f"ý {i} dài {k} từ (tối đa 25)")
        if len(a.split()) > 11:
            loi.append(f"nhãn ý {i} dài quá 11 từ")
    if not KHAM.search(v.get("di_kham", "")):
        loi.append("thiếu câu khi nào đi khám")
    if "kể mình nghe" not in v.get("ket", ""):
        luu_y.append("câu kết chưa mời các mẹ kể")
    if not v.get("nguon"):
        loi.append("chưa ghi nguồn")
    if not 30 <= giay <= 60:
        loi.append(f"ước tính {giay:.0f} giây, ngoài khoảng 30 đến 60")
    elif not 110 <= n <= 140:
        luu_y.append(f"{n} từ, các lời đã duyệt có 114 đến 132 từ")
    het = " ".join([v.get("tieu_de", "")] + phan).lower()
    loi += [f"có cụm cấm: {c}" for c in CAM if c in het]
    return n, giay, loi, luu_y


if __name__ == "__main__":
    ds = json.load(open(sys.argv[1], encoding="utf-8"))
    hong = False
    for v in ds if isinstance(ds, list) else [ds]:
        n, g, loi, luu_y = kiem(v)
        hong |= bool(loi)
        print(f"{'SỬA' if loi else 'ĐẠT'} | {v.get('tieu_de')} | {n} từ | khoảng {g:.0f} giây")
        for x in loi: print("   lỗi:", x)
        for x in luu_y: print("   lưu ý:", x)
    sys.exit(hong)
