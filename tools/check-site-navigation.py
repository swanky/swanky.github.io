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


def verify(root):
    menu = Menu()
    menu.feed((root/'index.html').read_text('utf8'))
    nav, overview = menu.links['navbar'], menu.links['site-overview']
    standard = {route(loc.text) for loc in ElementTree.parse(root/'sitemap.xml').findall('.//{*}loc')}
    chapters = {('/' + f.relative_to(root).parent.as_posix() + '/')
                for f in root.glob('*/text/**/index.html') if re.fullmatch(r'\d{3}', f.parent.name)}
    entries = json.loads((root/'assets/data/site-pages.json').read_text('utf8'))
    index = dict(entries)
    issues = []
    if not nav or not chapters:
        issues.append('Missing main navigation or chapter collection')
    if len(index) != len(entries):
        issues.append('Duplicate path in search index')
    for path, name in entries:
        if not isinstance(name, str) or not name.strip():
            issues.append(f'No search label: {path}')
        if not path.startswith('/') or path.startswith('//') or '..' in path.split('/') or route(HOST+path) != path:
            issues.append(f'Invalid site path: {path}')
        elif not (root/path.lstrip('/')/'index.html').is_file():
            issues.append(f'No page: {path}')
    for group, paths in [('Different menu entries', nav ^ overview), ('Missing navigation destinations', nav-index.keys()),
                         ('Missing search results', (standard | chapters)-index.keys()),
                         ('Unexpected search results', index.keys()-(standard | chapters))]:
        if paths:
            issues.append(f'{group}: {sorted(paths)[:12]}')
    if issues:
        raise SystemExit('\n'.join(issues[:20]))
    print(f'PASS {len(nav)} shared destinations, {len(standard)} sitemap pages, '
          f'{len(chapters)} original chapters, {len(index)} unique search results')


if __name__ == '__main__':
    verify(Path(sys.argv[1]) if len(sys.argv) > 1 else Path('_site'))
