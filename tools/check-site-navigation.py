"""Check the production Jekyll build. Usage: python -X utf8 tools/check-site-navigation.py _site"""
import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree


HOST = 'https://swanky.github.io'


def route(url):
    target = urlsplit(url)
    if target.netloc != urlsplit(HOST).netloc:
        return ''
    return unquote(target.path).removesuffix('index.html') or '/'


class Menu(HTMLParser):
    def __init__(self):
        super().__init__()
        self.active = None
        self.links = {'navbar': set(), 'site-overview': set()}

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if data.get('id') in self.links:
            self.active = data['id']
        elif self.active and tag == 'a' and data.get('href'):
            path = route(urljoin(HOST+'/', data['href']))
            if path:
                self.links[self.active].add(path)

    def handle_endtag(self, tag):
        # The two menus contain one navigation element each.
        if tag == 'nav':
            self.active = None


def reading_pages(root):
    # 古典小說的原文頁不進 sitemap（見 _config.yml），但搜尋找得到。
    # 網址有的是「第幾回」、有的是篇名，所以看 <body> 上的 data-reading，不看網址
    for contents in root.glob('*/text/index.html'):
        for file in contents.parent.parent.rglob('index.html'):
            with file.open('rb') as page:
                if re.search(rb'<body[^>]*\sdata-reading', page.read(40000)):
                    yield '/' + file.relative_to(root).parent.as_posix() + '/'


def verify(root):
    menu = Menu()
    menu.feed((root/'index.html').read_text('utf8'))
    nav, overview = menu.links['navbar'], menu.links['site-overview']
    standard = {route(loc.text) for loc in ElementTree.parse(root/'sitemap.xml').findall('.//{*}loc')}
    chapters = set(reading_pages(root))
    entries = json.loads((root/'assets/data/site-pages.json').read_text('utf8'))
    # 每一筆是 [路徑, 名稱]，或 [路徑, 名稱, [別名…]]（別名只給搜尋用，有的頁才有）
    index = {entry[0]: entry[1] for entry in entries}
    pages, anchors = {path for path in index if '#' not in path}, {}
    issues = []
    if not nav or not chapters:
        issues.append('Missing main navigation or chapter collection')
    if len(index) != len(entries):
        issues.append('Duplicate path in search index')
    for path, name, *more in entries:
        if not isinstance(name, str) or not name.strip():
            issues.append(f'No search label: {path}')
        if more and not (len(more) == 1 and more[0] and all(isinstance(a, str) and a.strip() for a in more[0])):
            issues.append(f'Bad aliases: {path}')
        page, _, anchor = path.partition('#')  # 名詞、作曲家這類條目指到頁面裡的一段
        if not page.startswith('/') or page.startswith('//') or '..' in page.split('/') or route(HOST+page) != page:
            issues.append(f'Invalid site path: {path}')
        elif not (root/page.lstrip('/')/'index.html').is_file():
            issues.append(f'No page: {path}')
        elif anchor:
            if page not in anchors:
                anchors[page] = set(re.findall(r'\sid="([^"]+)"', (root/page.lstrip('/')/'index.html').read_text('utf8')))
            if anchor not in anchors[page]:
                issues.append(f'No such section: {path}')
    # 總覽是補充，不是主選單的複本：主選單的每一項，總覽要找得到它或它的上一層
    alone = {path for path in nav if path != '/' and not any(path.startswith(p) for p in overview if p != '/')}
    for group, paths in [('Not reachable from the overview', alone), ('Missing navigation destinations', (nav | overview)-pages),
                         ('Missing search results', (standard | chapters)-pages),
                         ('Unexpected search results', pages-(standard | chapters))]:
        if paths:
            issues.append(f'{group}: {sorted(paths)[:12]}')
    if issues:
        raise SystemExit('\n'.join(issues[:20]))
    print(f'PASS {len(nav)} menu and {len(overview)} overview destinations, {len(standard)} sitemap pages, '
          f'{len(chapters)} original chapters, {len(index)} unique search results')


if __name__ == '__main__':
    verify(Path(sys.argv[1]) if len(sys.argv) > 1 else Path('_site'))
