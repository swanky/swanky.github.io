"""主題頁的圖示檔：把用到的 Lucide 圖示合成一個 assets/img/se-topic/icons.svg，頁面用 <use href="…#名稱"> 取用。

什麼時候要跑：_data/se_topics/ 的 icon 換了名稱，或版面用到新的圖示。
怎麼跑：先取得 Lucide 的圖示（npm pack lucide-static，解壓縮後有 icons 資料夾），再執行
    python -X utf8 tools/se-topic-icons.py <icons 資料夾>
"""
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
# 版面本身用到的圖示（按鈕、門、跑道、分頁）
UI = """x arrow-left arrow-right arrow-down rotate-cw bot mouse-pointer-click user-round copy check door-open git-commit-horizontal
chevron-down book-open play newspaper briefcase map graduation-cap scroll-text activity users link""".split()


def main(folder):
    data = ROOT / "_data" / "se_topics"
    names = set(UI)
    for f in ("checks.yml", "items.yml"):
        names |= {x["icon"] for x in yaml.safe_load((data / f).read_text("utf-8")).values()}
    out = ["<!-- 圖示：Lucide（https://lucide.dev），ISC 授權，部分源自 Feather（MIT）。由 tools/se-topic-icons.py 產生，不要手改。 -->",
           '<svg xmlns="http://www.w3.org/2000/svg">']
    for n in sorted(names):
        s = (Path(folder) / f"{n}.svg").read_text("utf-8")
        inner = re.sub(r"\s+", " ", s[s.index(">", s.index("<svg")) + 1:s.rindex("</svg>")]).replace("> <", "><").strip()
        out.append(f'<symbol id="{n}" viewBox="0 0 24 24">{inner}</symbol>')
    out.append("</svg>")
    p = ROOT / "assets" / "img" / "se-topic" / "icons.svg"
    p.write_text("\n".join(out) + "\n", "utf-8", newline="\n")
    print(f"{len(names)} 個圖示，{p.stat().st_size // 1024} KB → {p.relative_to(ROOT)}")


if __name__ == "__main__":
    main(sys.argv[1])
