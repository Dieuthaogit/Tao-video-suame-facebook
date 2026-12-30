#!/usr/bin/env python3
"""Kiểm bài đăng kèm video. Chỉ đọc. Dùng: python3 kiem_bai.py bai.md (nhiều bài cách nhau bằng dòng ===)."""
import re, sys

CAM = ["viba", "chữa khỏi", "khỏi hẳn", "trị dứt", "dứt điểm", "cam kết", "100%", "không cần bác sĩ",
       "khỏi cần đi khám", "thay thuốc"]
BAT_BUOC = ["#easynuoiconsuame", "#nghelambome"]
BO = ["#nuoiconbangsuame"]


def kiem(b):
    loi, luu_y = [], []
    tag = re.findall(r"#\w+", b)
    than = re.sub(r"#\w+", "", b).strip()
    doan = [d.strip() for d in re.split(r"\n\s*\n", than) if d.strip()]
    n = len(than.split())
    if not 70 <= n <= 150:
        loi.append(f"{n} từ, cần 70 đến 150")
    for i, d in enumerate(doan, 1):
        if not d.startswith("- ") and len(d.split()) > 60:
            loi.append(f"đoạn {i} dài {len(d.split())} từ, nên tách")
    if not re.search(r"đi khám|bác sĩ|tư vấn sữa mẹ|cấp cứu", than, re.I):
        loi.append("thiếu câu khi nào đi khám")
    if doan and "kể mình nghe" not in doan[-1]:
        luu_y.append("câu cuối chưa mời các mẹ kể")
    loi += [f"thiếu {t}" for t in BAT_BUOC if t not in tag]
    loi += [f"chị đã bảo bỏ {t}" for t in BO if t in [x.lower() for x in tag]]
    if len(tag) > 4:
        loi.append(f"{len(tag)} hashtag, tối đa 4")
    if re.search(r"\[.*?\]|---", than):
        loi.append("còn chỗ trống [ ] hoặc phần ghi chú nội bộ")
    loi += [f"có cụm cấm: {c}" for c in CAM if c in than.lower()]
    if len(re.findall(r"\bko\b", than, re.I)) > 4:
        luu_y.append("nhiều chữ viết tắt 'ko'")
    return n, loi, luu_y


if __name__ == "__main__":
    hong = False
    bai = [b for b in re.split(r"(?m)^===\s*$", open(sys.argv[1], encoding="utf-8").read()) if "#" in b and not b.lstrip().startswith("# ")]
    for i, b in enumerate(bai, 1):
        n, loi, luu_y = kiem(b)
        hong |= bool(loi)
        print(f"{'SỬA' if loi else 'ĐẠT'} | bài {i}: {b.strip().splitlines()[0][:60]} | {n} từ")
        for x in loi: print("   lỗi:", x)
        for x in luu_y: print("   lưu ý:", x)
    sys.exit(hong or not bai)
