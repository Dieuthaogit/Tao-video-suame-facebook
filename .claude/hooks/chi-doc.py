#!/usr/bin/env python3
"""Chốt chặn cho agent tro-ly-video-sua-me: chỉ cho chạy script kiểm và ghi nháp vào thư mục tạm.
Nhận JSON của PreToolUse. Mã 2 là chặn."""
import json, os, re, shlex, sys

TAM = "/tmp/tro-ly-video/"
SCRIPT = {"kiem_loi.py", "kiem_bai.py", "soat_video.py", "xep_lich.py", "kiem_truoc_hen.py"}
GOC = os.path.realpath(os.path.join(os.path.dirname(__file__), "..", "skills"))


def chan(m):
    print(f"Agent này chỉ đọc và đề xuất. Đã chặn: {m}", file=sys.stderr)
    sys.exit(2)


def trong_tam(p):
    return os.path.realpath(p).startswith(TAM)


try:
    d = json.load(sys.stdin)
    ten, vao = d["tool_name"], d["tool_input"]
    if ten == "Write":
        if not trong_tam(vao["file_path"]):
            chan(f"ghi ngoài {TAM}")
    elif ten == "Bash":
        lenh = vao["command"].strip()
        if re.search(r"[;&|<>`$\n\\]", lenh):
            chan("lệnh ghép hoặc chuyển hướng, chạy từng lệnh một")
        t = shlex.split(lenh)
        if t[0] == "python3" and len(t) > 1:
            s = os.path.realpath(os.path.join(d.get("cwd", "."), t[1]))
            if not (s.startswith(GOC + os.sep) and os.path.basename(s) in SCRIPT):
                chan(f"script ngoài danh sách: {t[1]}")
            if os.path.basename(s) == "soat_video.py" and not trong_tam(t[2]):
                chan("ảnh soát phải nằm trong thư mục tạm")
        elif t[0] not in {"ls", "date"}:
            chan(f"lệnh {t[0]}")
    else:
        chan(f"công cụ {ten}")
except SystemExit:
    raise
except Exception as e:  # không hiểu thì chặn
    chan(f"không đọc được yêu cầu ({e})")
