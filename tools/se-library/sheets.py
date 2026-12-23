#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""人物總覽頁的人像牆，和各區的社群分享圖。先跑完 photos.py 再跑這支。

用法：python -X utf8 tools/se-library/sheets.py
寫：assets/img/se-library/people-wall.webp  人像牆（只放本人照片，不含拿物件代替的）
    assets/img/se-library/ai-wall.webp      「他們怎麼看 AI」那幾位的頭像牆，入口頁用
    assets/img/se-library/og/<區>.jpg       1200×630 分享圖：真實照片＋區名（單則頁也用自己那一區的；文章和書共用 books）
"""
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
IMG = HERE.parents[1] / "assets" / "img" / "se-library"
REG = json.loads((HERE / "photos.json").read_text(encoding="utf-8"))
INDEX = json.loads((HERE.parents[1] / "_data" / "se_library" / "index.json").read_text(encoding="utf-8"))
FONT = "C:/Windows/Fonts/msjhbd.ttc"


def cover(im, w, h, at=0.5):
    """縮放並裁成 w×h；at 是直向裁切時保留的位置（0 靠上、1 靠下）。"""
    k = max(w / im.width, h / im.height)
    im = im.resize((max(w, round(im.width * k)), max(h, round(im.height * k))), Image.LANCZOS)
    x, y = (im.width - w) // 2, round((im.height - h) * at)
    return im.crop((x, y, x + w, y + h))


def grid(keys, cols, cw, ch, at=0.5, gap=0):
    rows = len(keys) // cols
    S = Image.new("RGB", (cols * cw + (cols - 1) * gap, rows * ch + (rows - 1) * gap), "#1c1a17")
    for n, k in enumerate(keys[: cols * rows]):
        S.paste(cover(Image.open(IMG / f"{k}-s.webp").convert("RGB"), cw, ch, at), ((n % cols) * (cw + gap), (n // cols) * (ch + gap)))
    return S


def seat():
    """動手玩那張：兩個人和最後一個名額，和頁面上的線條圖同一個意思。"""
    z = 2
    S = Image.new("RGB", (1200 * z, 420 * z), "#121b36")
    d = ImageDraw.Draw(S)
    for x in (390, 810):
        d.ellipse([v * z for v in (x - 46, 96, x + 46, 188)], outline="#fffdf9", width=9 * z)
        d.arc([v * z for v in (x - 88, 212, x + 88, 408)], 180, 360, fill="#fffdf9", width=9 * z)
        d.line([v * z for v in (x - 84, 308, x + 84, 308)], fill="#fffdf9", width=9 * z)
    d.rounded_rectangle([v * z for v in (548, 156, 652, 260)], 12 * z, fill="#a3c5ff")
    d.text((600 * z, 208 * z), "1", font=ImageFont.truetype(FONT, 70 * z), fill="#121b36", anchor="mm")
    return S.resize((1200, 420), Image.LANCZOS)


def main():
    people = [r["key"] for r in INDEX["people"] if r["key"] in REG and not REG[r["key"]].get("obj")]
    big = [k for k in people if REG[k]["sw"] >= 200]
    grid(big, 10, 160, 200, 0.22).save(IMG / "people-wall.webp", "WEBP", quality=72, method=6)
    views = json.loads((HERE.parents[1] / "_data" / "se_library" / "ai_views.json").read_text(encoding="utf-8"))
    faces = [Path(v["img"]["s"]).name[: -len("-s.webp")] for g in views["groups"] for v in g["items"] if v.get("img")]
    grid(faces, 6, 160, 200, 0.22).save(IMG / "ai-wall.webp", "WEBP", quality=74, method=6)

    def pick(sec, prefer):
        have = [r["key"] for r in INDEX[sec] if r["key"] in REG]
        return [k for k in prefer if k in have] + [k for k in have if k not in prefer]

    one = lambda k, at=0.5: cover(Image.open(IMG / f"{k}.webp").convert("RGB"), 1200, 420, at)
    six = lambda sec, prefer: grid(pick(sec, prefer)[:6], 3, 400, 210)
    sets = {
        "events": ("事故與故事", "#2c1611", six("events", ["event-moth", "event-apollo", "event-ariane", "event-knight", "event-therac", "event-crowdstrike"])),
        "people": ("人物", "#251d13", grid(big[:16], 8, 150, 210, 0.2)),
        "techniques": ("做法", "#0f2620", six("techniques", ["tech-idempotency", "tech-containers-iac", "tech-feature-flags", "tech-strangler-fig", "tech-observability", "tech-twelve-factor"])),
        "books": ("書與文章", "#1f1a14", one("door-books", 0.42)),
        "play": ("動手玩", "#121b36", seat()),
        "ai-views": ("他們怎麼看 AI", "#251d13", grid(faces[:16], 8, 150, 210, 0.2)),
        "industry": ("業界怎麼做", "#16201c", one("door-industry", 0.45)),
        "generations": ("你是哪一代", "#2a1a14", one("door-generations", 0.45)),
        "glossary": ("名詞", "#1f1a14", one("tech-rag", 0.5)),
    }
    (IMG / "og").mkdir(exist_ok=True)
    for sec, (name, tint, top) in sets.items():
        S = Image.new("RGB", (1200, 630), tint)
        S.paste(top, (0, 0))
        d = ImageDraw.Draw(S)
        d.rectangle((0, 420, 1200, 630), fill=tint)
        d.text((56, 444), name, font=ImageFont.truetype(FONT, 78), fill="#fffdf9")
        d.text((58, 556), "軟體工程學習分享｜史旺基", font=ImageFont.truetype(FONT, 32), fill="#ecc99a")
        S.save(IMG / "og" / f"{sec}.jpg", quality=84, optimize=True)
    print("人像牆", len(big), "張、AI 那頁", len(faces), "張；分享圖", ", ".join(sets))


if __name__ == "__main__":
    main()
