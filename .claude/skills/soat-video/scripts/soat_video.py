#!/usr/bin/env python3
"""Soát video trước khi gửi chị duyệt. Không sửa tệp video.
Dùng: python3 soat_video.py thu-muc-anh video1.mp4 [video2.mp4 ...]
Cần ffmpeg, ffprobe, numpy. Ảnh tờ soát (mỗi 2 giây 1 khung) ghi vào thu-muc-anh."""
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np


def chay(*a):
    return subprocess.run(a, capture_output=True, check=True)


def soat(tep, ra):
    loi, luu_y = [], []
    j = json.loads(chay("ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", tep).stdout)
    hinh = next(s for s in j["streams"] if s["codec_type"] == "video")
    tieng = [s for s in j["streams"] if s["codec_type"] == "audio"]
    giay, mb = float(j["format"]["duration"]), int(j["format"]["size"]) / 1e6
    if (hinh["width"], hinh["height"]) != (1080, 1920):
        loi.append(f"khung {hinh['width']}x{hinh['height']}, cần 1080x1920")
    if not 30 <= giay <= 60:
        loi.append(f"dài {giay:.0f} giây, cần 30 đến 60")
    if hinh["codec_name"] != "h264":
        loi.append(f"mã hình {hinh['codec_name']}, cần h264")
    if mb > 10:
        luu_y.append(f"nặng {mb:.1f} MB, làm thêm bản dưới 10 MB để tải lên qua trình duyệt")
    if not tieng:
        loi.append("không có đường tiếng")
    else:
        do = subprocess.run(["ffmpeg", "-i", tep, "-vn", "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True).stderr
        m = re.search(r"mean_volume: (-?[\d.]+|-inf)", do)
        if not m or m[1] == "-inf" or float(m[1]) < -50:
            loi.append("tiếng gần như câm")
    # Độ tươi: phần trăm điểm ảnh có màu rực. Bản chị chê "nhạt" đo được 0,0; các bản chị duyệt từ 2,3 trở lên.
    raw = chay("ffmpeg", "-v", "error", "-i", tep, "-vf", "fps=1/2,scale=90:160", "-f", "rawvideo", "-pix_fmt", "rgb24", "-").stdout
    a = np.frombuffer(raw, np.uint8).reshape(-1, 160, 90, 3) / 255.0
    ruc = 100 * ((a.max(3) - a.min(3)) > 0.45).mean()
    if ruc < 1:
        loi.append(f"màu nhạt, chỉ {ruc:.1f}% điểm ảnh rực (bản đã duyệt từ 2,3%)")
    toi = [i * 2 for i, k in enumerate(a) if k.max(2).mean() < 0.08]
    if toi:
        loi.append(f"khung gần như đen ở giây {toi}")
    to = Path(ra) / (Path(tep).stem + "-to-soat.png")
    chay("ffmpeg", "-v", "error", "-y", "-i", tep, "-vf", "fps=1/2,scale=270:-1,tile=8x4", "-frames:v", "1", str(to))
    return tep, giay, mb, ruc, loi, luu_y, to


if __name__ == "__main__":
    ra = sys.argv[1]
    Path(ra).mkdir(parents=True, exist_ok=True)
    hong = False
    with ThreadPoolExecutor(3) as p:
        for tep, giay, mb, ruc, loi, luu_y, to in p.map(lambda t: soat(t, ra), sys.argv[2:]):
            hong |= bool(loi)
            print(f"{'SỬA' if loi else 'ĐẠT'} | {Path(tep).name} | {giay:.0f} giây | {mb:.1f} MB | màu rực {ruc:.1f}%")
            for x in loi: print("   lỗi:", x)
            for x in luu_y: print("   lưu ý:", x)
            print("   xem bằng mắt:", to)
    sys.exit(hong)
