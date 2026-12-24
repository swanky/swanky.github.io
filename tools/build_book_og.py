"""組一張書的分享圖：六位角色定妝照的正面特寫＋書名＋一行說明，1200×630。

用法（需 Pillow，字型用 Windows 內建的標楷體與微軟正黑體）：
  python -X utf8 tools/build_book_og.py <書 id> <書名> "<說明>" slug[:臉部中心百分比[:上緣-下緣百分比]] ×6

臉部中心百分比是臉在整張定妝照裡的水平位置，預設 17（定妝照左欄正面特寫的中線）。
上緣-下緣預設 0.9-86.9；特寫那一格比較矮，或上面有一條邊時才要改（例 18.5:0.9-78）。
輸出 assets/img/books/<書 id>/og.jpg。書 id 填「.」就是書架那張，角色寫成「書 id/slug」，輸出 assets/img/books/og.jpg。
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

book, title, line, *people = sys.argv[1:]
assert len(people) == 6, '要剛好六位角色'
base = Path('assets/img/books') / book
canvas = Image.new('RGB', (1200, 630), '#110f0e')
CW, CH = 200, 467
for i, p in enumerate(people):
    slug, focus, span = (p.split(':') + ['', ''])[:3]
    top, bottom = (float(v) / 100 for v in (span or '0.9-86.9').split('-'))
    owner, _, name = slug.rpartition('/')
    im = Image.open(base / owner / 'characters' / f'{name}.jpg').convert('RGB')
    y = im.height * top
    h = im.height * (bottom - top)           # 切掉胸口以下，臉大一點
    w = h * CW / CH
    cx = im.width * float(focus or 17) / 100
    x = max(0, min(cx - w / 2, im.width * 0.34 - w))
    canvas.paste(im.crop((round(x), round(y), round(x + w), round(y + h))).resize((CW, CH), Image.LANCZOS), (i * CW, 0))
d = ImageDraw.Draw(canvas)
d.rectangle((0, CH, 1200, CH + 2), fill='#c9994a')
kai = ImageFont.truetype('C:/Windows/Fonts/kaiu.ttf', 80)
hei = ImageFont.truetype('C:/Windows/Fonts/msjhl.ttc', 30)
d.text((66, 552), title, font=kai, fill='#d9a441', anchor='lm')
d.text((66 + d.textlength(title, font=kai) + 74, 552), line, font=hei, fill='#e8dcc0', anchor='lm')
out = base / 'og.jpg'
canvas.save(out, quality=88, optimize=True)
print(out, canvas.size, f'{out.stat().st_size // 1024} KB')
