#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""軟體工程學習區子頁的圖片：抓圖、裁切、轉 webp、寫入登記表。

用法：python -X utf8 tools/se-library/photos.py [--cache <放原圖的資料夾>] [代號 ...]
      python -X utf8 tools/se-library/photos.py --text   只把替代文字、圖說、授權、焦點同步到登記表，不動圖檔

讀：tools/se-library/photos_src.json   每張圖的來源頁、作者、授權、焦點、替代文字、圖說（手寫）
      real：照片拍的就是那個做法本身，不是拿來打比方
寫：assets/img/se-library/<代號>.webp   單則頁用的大圖（最寬 960，不放大）
    assets/img/se-library/<代號>-s.webp 清單小圖（人物 4:5 對準臉，其他 3:2；標誌類寫 fit，整張放進底色、不裁切）
    tools/se-library/photos.json        給 import.py 用的登記表
原圖抓一次就放在快取資料夾，不進 git。Wikimedia Commons 只抓標準尺寸縮圖（500／960／1280），
一次一個請求、遇到 429 照對方給的秒數等。
"""
import argparse
import io
import json
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / "assets" / "img" / "se-library"
UA = {"User-Agent": "static-site-image-fetch/1.0 (educational website; one-off use)"}


def fetch(e, key, cache):
    for ext in (".jpg", ".png", ".webp"):
        p = cache / (key + ext)
        if p.exists() and p.stat().st_size > 4000:
            return p
    if e.get("local"):
        return ROOT / e["local"]
    url, name = e["original"], e["original"].rsplit("/", 1)[1]
    size = next((s for s in (e.get("size", 1280), 1280, 960, 500, 330) if e["w"] >= s), None)
    if size:
        url = url.replace("/commons/", "/commons/thumb/") + f"/{size}px-{name}" + (".png" if name.lower().endswith(".svg") else "")
    p = cache / (key + (".png" if url.lower().endswith(".png") else ".jpg"))
    for n in range(6):
        time.sleep(1.5)
        try:
            p.write_bytes(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40).read())
            return p
        except urllib.error.HTTPError as err:
            wait = err.headers.get("Retry-After")
            time.sleep(min(120, int(wait) if wait and wait.isdigit() else 15 * (n + 1)))
    sys.exit(f"抓不到 {key}：{url}")


def window(w, h, ratio, cx, cy, want=None, at=0.5):
    """在 w×h 裡取一塊 ratio（寬÷高）的範圍，(cx, cy) 是焦點、at 是焦點落在高度的哪裡。"""
    cw = min(w, h * ratio, want or 10**9)
    ch = cw / ratio
    x = min(max(cx * w - cw / 2, 0), w - cw)
    y = min(max(cy * h - ch * at, 0), h - ch)
    return tuple(round(v) for v in (x, y, x + cw, y + ch))


def save(im, path, limit):
    q = 80
    while True:
        b = io.BytesIO()
        im.save(b, "WEBP", quality=q, method=5)
        if b.tell() <= limit or q <= 56:
            path.write_bytes(b.getvalue())
            return b.tell()
        q -= 6


TEXT = ("alt", "cap", "by", "lic", "lic_url", "page", "noun", "obj", "real")


def sync_text():
    """只改文字時用：圖檔重壓一次，內容沒變也會變成新檔案，版本庫會白白變大。"""
    src = json.loads((HERE / "photos_src.json").read_text(encoding="utf-8"))
    reg_file = HERE / "photos.json"
    reg = json.loads(reg_file.read_text(encoding="utf-8"))
    missing = [k for k in src if k not in reg]
    if missing:
        sys.exit(f"登記表沒有這幾張，請先不加 --text 跑一次：{missing}")
    n = 0
    for k, e in src.items():
        r, was = reg[k], json.dumps(reg[k], sort_keys=True)
        for f in TEXT:
            r.pop(f, None)
            if e.get(f):
                r[f] = e[f]
        if e.get("focus") and not e.get("face") and not e.get("fit"):
            r["lp"] = "{}% {}%".format(*(round(v * 100) for v in e["focus"]))
        n += was != json.dumps(r, sort_keys=True)
    reg_file.write_text(json.dumps({k: reg[k] for k in src}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    print("更新文字", n, "張")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--cache", default=str(HERE / ".cache"))
    ap.add_argument("--text", action="store_true")
    ap.add_argument("keys", nargs="*")
    a = ap.parse_args()
    if a.text:
        return sync_text()
    cache = Path(a.cache)
    cache.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)
    src = json.loads((HERE / "photos_src.json").read_text(encoding="utf-8"))
    reg_file = HERE / "photos.json"
    reg = json.loads(reg_file.read_text(encoding="utf-8")) if a.keys and reg_file.exists() else {}
    todo = [k for k in src if not a.keys or k in a.keys]
    files = {k: fetch(src[k], k, cache) for k in todo}  # 抓圖一張一張來，裁切壓縮才平行做

    def one(key):
        e = src[key]
        im = ImageOps.exif_transpose(Image.open(files[key]))
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            bg = Image.new("RGB", im.size, e.get("bg", "#ffffff"))
            bg.paste(im, mask=im.split()[-1])
            im = bg
        im = im.convert("RGB")
        if e.get("crop"):
            x0, y0, x1, y1 = e["crop"]
            im = im.crop((round(x0 * im.width), round(y0 * im.height), round(x1 * im.width), round(y1 * im.height)))
        big = im.copy()
        big.thumbnail((960, 1100) if im.width >= im.height else (880, 1100), Image.LANCZOS)
        if e.get("face"):
            cx, cy, fw = e["face"]
            box = window(im.width, im.height, 0.8, cx, cy, want=fw * im.width / 0.42, at=0.43)
            small, pos = im.crop(box), "50% 22%"
            small.thumbnail((400, 500), Image.LANCZOS)
        elif e.get("fit"):
            # 標誌裁掉一邊就認不出來：整張縮小放進同色的底，原圖小的不放大。fit＝底的寬度
            W, H = e["fit"], round(e["fit"] / 1.5)
            part, pos, lp = im.copy(), None, None
            part.thumbnail((round(W * 0.84), round(H * 0.84)), Image.LANCZOS)
            small = Image.new("RGB", (W, H), e.get("bg", "#ffffff"))
            small.paste(part, ((W - part.width) // 2, (H - part.height) // 2))
        else:
            cx, cy = e.get("focus", [0.5, 0.5])
            small, pos = im.crop(window(im.width, im.height, 1.5, cx, cy)), None
            small.thumbnail((480, 320), Image.LANCZOS)
            lp = f"{round(cx * 100)}% {round(cy * 100)}%" if e.get("focus") else None
        size = save(big, OUT / f"{key}.webp", 130_000) + save(small, OUT / f"{key}-s.webp", 30_000)
        r = {"l": f"/assets/img/se-library/{key}.webp", "lw": big.width, "lh": big.height,
             "s": f"/assets/img/se-library/{key}-s.webp", "sw": small.width, "sh": small.height}
        if pos:
            r["pos"] = pos
        elif lp:
            r["lp"] = lp  # 大圖放進別的比例時，對準焦點
        if e.get("fit"):
            r["fit"] = True  # 清單只用小圖，大圖放進去會被裁
        for f in TEXT:
            if e.get(f):
                r[f] = e[f]
        if e.get("crop"):
            r["mod"] = "有裁切"
        return key, r, size

    with ThreadPoolExecutor(8) as pool:
        done = list(pool.map(one, todo))
    reg.update({k: r for k, r, _ in done})
    reg = {k: reg[k] for k in src if k in reg}
    total = sum(n for _, _, n in done)
    reg_file.write_text(json.dumps(reg, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")
    print(len(reg), "張，這次寫入", round(total / 1e6, 2), "MB")


if __name__ == "__main__":
    main()
