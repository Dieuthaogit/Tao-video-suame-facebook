#!/usr/bin/env python3
"""Kiểm trước khi hẹn giờ. Chỉ đọc, không đụng Facebook.
Dùng: python3 kiem_truoc_hen.py lo-dang.csv [--bay-gio 2026-12-30T07:30]
Cột: video,bai,ngay,gio,duyet_video,duyet_bai (ghi lời chị duyệt hoặc ngày duyệt; để trống là chưa duyệt). Giờ Việt Nam.
Cột bai là tên tệp, hoặc "tep.md#3" để lấy bài thứ 3 trong tệp ngăn bằng dòng ===."""
import argparse, csv, re, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

VN = timezone(timedelta(hours=7))
TEN = ["thứ 2", "thứ 3", "thứ 4", "thứ 5", "thứ 6", "thứ 7", "chủ nhật"]

if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("lo"); p.add_argument("--bay-gio")
    a = p.parse_args()
    nay = datetime.fromisoformat(a.bay_gio).replace(tzinfo=VN) if a.bay_gio else datetime.now(VN)
    goc, thay, hong = Path(a.lo).parent, {}, False
    for i, r in enumerate(csv.DictReader(open(a.lo, encoding="utf-8")), 1):
        loi = []
        luc = datetime.fromisoformat(f"{r['ngay']}T{r['gio']}").replace(tzinfo=VN)
        if luc < nay + timedelta(minutes=30):
            loi.append("giờ hẹn đã qua hoặc còn dưới 30 phút")
        if not 6 <= luc.hour < 18:
            loi.append("giờ hẹn vào buổi tối")
        ten, _, thu_tu = r["bai"].partition("#")
        v, b = goc / r["video"], goc / ten
        if not v.is_file(): loi.append(f"không thấy {r['video']}")
        elif v.stat().st_size > 10e6: loi.append("video trên 10 MB, làm bản nhẹ trước")
        chu = b.read_text(encoding="utf-8").strip() if b.is_file() else ""
        if thu_tu:
            ds = [x.strip() for x in re.split(r"(?m)^===\s*$", chu) if "#" in x and not x.lstrip().startswith("# ")]  # bỏ phần tiêu đề tệp
            chu = ds[int(thu_tu) - 1] if 0 < int(thu_tu) <= len(ds) else ""
        if not chu: loi.append(f"không thấy hoặc trống {r['bai']}")
        if "#nuoiconbangsuame" in chu.lower(): loi.append("còn hashtag chị đã bỏ")
        if not (r.get("duyet_video") or "").strip(): loi.append("chị chưa duyệt video")
        if not (r.get("duyet_bai") or "").strip(): loi.append("chị chưa duyệt bài đăng")
        for loai, k in (("giờ hẹn", luc), ("video", r["video"])):
            if k in thay: loi.append(f"trùng {loai} với dòng {thay[k]}")
            thay.setdefault(k, i)
        hong |= bool(loi)
        print(f"{'DỪNG' if loi else 'HẸN ĐƯỢC'} | {i} | {TEN[luc.weekday()]}, {luc:%d/%m/%Y %H:%M} | {r['video']} | mở đầu: {(chu.splitlines() or [''])[0][:50]}")
        for x in loi: print("   lý do:", x)
    sys.exit(hong)
