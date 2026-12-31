#!/usr/bin/env python3
"""Xếp lịch video, tránh trùng bài khác. Chỉ đọc, in lịch ra màn hình dạng CSV.
Dùng: python3 xep_lich.py lich-ban.csv video.txt --tu 2027-01-02 [--thu 3,5,7] [--gio 15:30,16:30,09:30,08:30]
lich-ban.csv có cột: noi,ngay,gio,noi_dung. Cột ngay là ngày YYYY-MM-DD, hoặc thứ lặp lại như "T3,T5,T7" hay "hang-ngay",
có thể thêm khoảng ngày: "T3,T5,T7@2027-01-05..2027-01-19". Thêm cột chu_de (số chủ đề) nếu biết.
video.txt mỗi dòng một video, theo thứ tự đăng, có thể ghi số chủ đề ở đầu: "14|Bú theo giờ"."""
import argparse, csv, sys
from datetime import date, timedelta


def phut(g):
    h, m = map(int, g.split(":"))
    return h * 60 + m


def thu(d):  # thứ kiểu Việt Nam: 2..7, chủ nhật là 8
    return d.isoweekday() + 1


def ban_ngay(o, d):
    ngay, _, khoang = o.partition("@")
    if khoang:
        a, b = khoang.split("..")
        if (a and d < date.fromisoformat(a)) or (b and d > date.fromisoformat(b)):
            return False
    if ngay == "hang-ngay":
        return True
    if ngay[:1] in "TC":
        return thu(d) in [8 if t.strip() == "CN" else int(t.strip()[1:]) for t in ngay.split(",")]
    return date.fromisoformat(ngay) == d


def vuong(ban, d, g, noi, cach):
    """Cùng trang phải cách ít nhất `cach` phút; kênh khác chỉ cần không trùng giờ (30 phút)."""
    return [b for b in ban if ban_ngay(b["ngay"], d)
            and abs(phut(b["gio"]) - phut(g)) < (cach if b["noi"] == noi else 30)]


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("ban"); p.add_argument("video")
    p.add_argument("--tu", required=True); p.add_argument("--thu", default="3,5,7")
    p.add_argument("--gio", default="15:30,16:30,09:30,08:30")
    p.add_argument("--noi", default="trang-ca-nhan"); p.add_argument("--cach", type=int, default=60)
    a = p.parse_args()
    gio = a.gio.split(",")
    if any(not 6 * 60 <= phut(g) < 18 * 60 for g in gio):
        sys.exit("Chị chỉ muốn đăng buổi sáng hoặc chiều (06:00 đến trước 18:00).")
    ban = list(csv.DictReader(open(a.ban, encoding="utf-8")))
    video = [v.strip() for v in open(a.video, encoding="utf-8") if v.strip()]
    ngay, d = [], date.fromisoformat(a.tu)
    thus = [int(t) for t in a.thu.split(",")]
    while len(ngay) < len(video):
        if thu(d) in thus: ngay.append(d)
        d += timedelta(1)
    for g in gio:
        kt = [(x, b) for x in ngay for b in vuong(ban, x, g, a.noi, a.cach)]
        if not kt:
            print("ngay,thu,gio,video")
            for x, v in zip(ngay, video):
                cd, co, ten = v.partition("|")
                print(f"{x},{'CN' if thu(x) == 8 else 'T%d' % thu(x)},{g},{ten if co else v}")
                for b in ban if co else []:
                    gan = [k for k in range(-3, 4) if ban_ngay(b["ngay"], x + timedelta(k))]
                    if (b.get("chu_de") or "").strip() == cd.strip() and gan:
                        print(f"# trùng chủ đề {cd}: {b['noi_dung']} {b['gio']} ngày {x + timedelta(gan[0])}", file=sys.stderr)
            break
        print(f"# bỏ {g}: vướng {kt[0][1]['noi_dung']} {kt[0][1]['gio']} ngày {kt[0][0]}", file=sys.stderr)
    else:
        sys.exit("Không có giờ nào trống cho mọi ngày. Thêm giờ vào --gio rồi chạy lại.")
