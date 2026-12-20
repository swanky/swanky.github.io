"""After a Jekyll build, run python -X utf8 tests/book-turn.py [--root _site]."""
import argparse
from collections import Counter, defaultdict
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys


workspace = Path(__file__).resolve().parents[1]
options = argparse.ArgumentParser(description="Audit chapter navigation against the published chapter inventory.")
options.add_argument("--root", type=Path, default=workspace / "_site")
options.add_argument("--source", type=Path, default=workspace)
args = options.parse_args()
source, root = args.source.resolve(strict=True), args.root.resolve(strict=True)
groups = defaultdict(dict)
errors = Counter()
examples = {}


def fail(kind, path, note=""):
    errors[kind] += 1
    examples.setdefault(kind, f"{path} {note}".strip())


# Determine neighbors independently of the generated HTML or pager code.
for folder in ("_books", "_jinpingmei"):
    for f in (source / folder).glob("*.html"):
        front = f.read_text(encoding="utf-8").split("---", 2)[1]
        meta = {k: v.strip().strip('"') for k, v in re.findall(r"(?m)^(\w+):[ \t]*(.+)$", front)}
        book = meta.get("book_id", "jinpingmei")
        edition = meta.get("edition_id") or meta["edition"]
        chapters = groups["text", book, edition]
        n = int(meta["chapter"])
        if n in chapters:
            fail("duplicate chapter in source", f)
        chapters[n] = meta["permalink"], meta["label"]

for row in json.loads((source / "_data/jinpingmei_comic.json").read_text(encoding="utf-8"))["chapters"]:
    n = int(row["number"])
    groups["comic", "jinpingmei", ""][n] = f"/jinpingmei/comic/{n:03d}/", row["label"]
for f in (source / "_data/honglou_full").glob("c[0-9][0-9][0-9].json"):
    row = json.loads(f.read_text(encoding="utf-8"))
    n = int(row["number"])
    groups["comic", "honglou", ""][n] = f"/honglou/comic/{n:03d}/", row["label"]


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.headers = []
        self.head_nav = []
        self.links = defaultdict(list)
        self.sections = Counter()
        self.article = {}
        self.nav = self.anchor = self.h1 = None
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        names = a.get("class", "").split()
        if tag == "nav":
            if "chapter-turn" in names:
                self.nav = "top"
            elif any(c in names for c in ("bk-pager", "jpm-pager", "chapter-end")):
                self.nav = "bottom"
            if self.nav:
                self.sections[self.nav] += 1
        elif tag == "h1":
            self.h1 = []
            self.headers.append(self.h1)
            if self.nav == "top":
                self.head_nav.append(self.h1)
        elif tag == "article" and a.get("id") == "chapter-body":
            self.article = a
        elif tag == "a" and self.nav:
            rel = a.get("rel")
            if rel in ("prev", "next") or self.nav == "top":
                self.anchor = []
                self.links[self.nav, rel].append((a.get("href"), self.anchor))

    def handle_data(self, data):
        if self.h1 is not None:
            self.h1.append(data)
        if self.anchor is not None:
            self.anchor.append(data)

    def handle_endtag(self, tag):
        if tag == "h1":
            self.h1 = None
        elif tag == "nav":
            self.nav = None
        elif tag == "a":
            self.anchor = None


def filepath(path):
    return root / path.strip("/") / "index.html"


expected = {path for chapters in groups.values() for path, label in chapters.values()}
actual = set()
if not expected:
    sys.exit("Empty chapter inventory")
for book in {key[1] for key in groups}:
    for mode in ("text", "comic"):
        for f in (root / book / mode).glob("**/[0-9][0-9][0-9]/index.html"):
            actual.add("/" + f.parent.relative_to(root).as_posix() + "/")
for path in sorted(actual - expected):
    fail("unexpected built page", path)

grand = Counter()
for (mode, book, edition), chapters in sorted(groups.items()):
    nums = sorted(chapters)
    start = sum(errors.values())
    counts = Counter()
    for i, n in enumerate(nums):
        path, label = chapters[n]
        if path not in actual:
            fail("missing built page", path)
            continue
        page = Page(filepath(path).read_text(encoding="utf-8"))
        counts["pages"] += 1
        for region in ("top", "bottom"):
            if page.sections[region] != 1:
                fail(f"{region} nav count", path, page.sections[region])
        if len(page.headers) != 1 or len(page.head_nav) != 1 or "".join(page.headers[0]).strip() != label:
            fail("h1 count, location or label", path, repr(page.headers)[:80])
        for region, relation in page.links:
            if relation not in ("prev", "next"):
                fail("unlabelled top anchor", path, relation)
        for rel, j in (("prev", i - 1), ("next", i + 1)):
            target = nums[j] if 0 <= j < len(nums) else None
            wanted = [chapters[target][0]] if target is not None else []
            if mode == "text" and page.article.get("data-" + rel) != (wanted or [""])[0]:
                fail("article " + rel, path, wanted)
            for region in ("top", "bottom"):
                links = page.links[region, rel]
                urls = [href for href, _ in links]
                counts[region] += len(urls)
                if urls != wanted:
                    fail(f"{region} {rel} order, edition or count", path, f"{urls} expected {wanted}")
                for href, text in links:
                    if href not in actual:
                        fail("dead link", path, href)
                    if region == "top" and target is not None:
                        caption = "".join(text).replace("←", "").replace("→", "").strip()
                        if target == 0:
                            correct = caption == chapters[target][1]
                        elif abs(target - n) > 1:
                            correct = caption in {f"第{target}回", chapters[target][1]}
                        else:
                            correct = caption == ("上一回" if rel == "prev" else "下一回")
                        if not correct:
                            fail("top link caption", path, f"{caption!r} -> {target}")
            if [u for u, _ in page.links["top", rel]] != [u for u, _ in page.links["bottom", rel]]:
                fail("top and bottom differ", path, rel)
    print(f"{mode} {book} {edition or '-'} pages={counts['pages']} top={counts['top']} "
          f"bottom={counts['bottom']} issues={sum(errors.values()) - start}")
    grand.update(counts)
for issue, count in errors.items():
    print(f"{issue} x {count}, example {examples[issue]}")
print("FAIL" if errors else "PASS", f"{grand['pages']}/{len(expected)} pages, "
      f"{grand['top']} top links, {grand['bottom']} bottom links, {sum(errors.values())} issues")
sys.exit(int(bool(errors)))
