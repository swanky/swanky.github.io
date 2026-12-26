# 替技術專欄的封面做一張很小的圖（同名 -mini.webp，256×144），給 /technical/articles/ 的城市和清單、/technical/agentic-engineering/ 的列表用。
# 用法：python -X utf8 tools/make-cover-minis.py        （只補缺的；make-cover-thumbs.ps1 結尾會自動呼叫）
# 來源優先用 -card.jpg。.svg 封面 Pillow 讀不了，現有的都已經轉好；之後的新封面一律是 .jpg。
import glob, os, re, sys

try:
    from PIL import Image
except ImportError:
    sys.exit('需要 Pillow：python -m pip install pillow')

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
made, skipped = 0, []
for post in sorted(glob.glob('_posts/*.md')):
    text = open(post, encoding='utf-8-sig').read()
    front = re.match(r'---\r?\n(.*?)\r?\n---', text, re.S)
    if not front or not re.search(r'^categories:.*(technical|claude-code)', front.group(1), re.M):
        continue
    cover = re.search(r'^cover_image:[ \t]*["\']?([^"\'\r\n]+)', front.group(1), re.M)
    if not cover:
        continue
    src = '.' + cover.group(1).strip()
    base = re.sub(r'\.[A-Za-z]+$', '', src)
    out = base + '-mini.webp'
    if os.path.exists(out):
        continue
    card = base + '-card.jpg'
    if os.path.exists(card):
        src = card
    if src.lower().endswith('.svg') or not os.path.exists(src):
        skipped.append(src)
        continue
    im = Image.open(src).convert('RGB')
    w, h = im.size
    if w * 9 > h * 16:                      # 太寬：左右各裁一點
        nw = round(h * 16 / 9); x = (w - nw) // 2; im = im.crop((x, 0, x + nw, h))
    elif w * 9 < h * 16:                    # 太高：和列表卡片一樣，裁成 16:9
        at = re.search(r'^cover_position:.*?(\d+)%["\']?\s*$', front.group(1), re.M)
        nh = round(w * 9 / 16); y = round((h - nh) * (int(at.group(1)) if at else 50) / 100); im = im.crop((0, y, w, y + nh))
    im.resize((256, 144), Image.LANCZOS).save(out, quality=72, method=6)
    made += 1
print(f'做了 {made} 張 -mini.webp')
for s in skipped:
    print('略過：', s)
