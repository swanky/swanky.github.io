"""把兩套塔羅牌面各拼成一張圖，給 /story/ 的牌環用（156 張牌只要載入兩個檔）。

用法：python -X utf8 tools/build-story-cards.py
來源：assets/img/tarot/<牌組>/*.jpg；輸出：assets/img/story/cards-<牌組>.webp
排列順序＝assets/js/tarot/tarot-deck.js 的 CARDS（大牌 0–21，再來權杖、聖杯、寶劍、錢幣各 1–14），一列 13 張。
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
COLS = 13
SIZES = {'': (192, 288), '-s': (128, 192)}  # -s 給手機
ORDER = [f'major-{i:02d}' for i in range(22)] + [f'{s}-{r:02d}' for s in ('wands', 'cups', 'swords', 'pentacles') for r in range(1, 15)]

for deck in ('uniform', 'clonex'):
    faces = [Image.open(ROOT / f'assets/img/tarot/{deck}/{name}.jpg').convert('RGB') for name in ORDER]
    for suffix, (w, h) in SIZES.items():
        sheet = Image.new('RGB', (COLS * w, len(ORDER) // COLS * h))
        for k, face in enumerate(faces):
            sheet.paste(face.resize((w, h), Image.LANCZOS), (k % COLS * w, k // COLS * h))
        out = ROOT / f'assets/img/story/cards-{deck}{suffix}.webp'
        sheet.save(out, quality=74, method=6)
        print(out.name, sheet.size, out.stat().st_size // 1024, 'KB')
