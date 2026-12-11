# Web3 知識庫條目檢查。用法（在 repo 根目錄）：python -X utf8 tools/wiki-check.py [--fix]
# 檢查 _web3_wiki/*.md 的欄位、條目互連、禁用字、字數、圖檔；--fix 只校正 figure 的寬高。
import re, sys, glob, os
FIX = '--fix' in sys.argv
BAD = ['台灣大', 'TWM', 'momo', 'myfone', 'mo 幣', 'mo幣', '富邦', 'Open Possible', '真實世界資產',
       '本簡報', '這場分享', 'Meetup', '高中生', '小白', '新手村', 'LINE Pay', '街口']
BAD_BODY = ['智慧合約']          # aliases 可以收，內文與標題不行
LIMITS = {'term': (200, 650), 'path': (80, 480), 'concept': (300, 1400)}
docs = {}
for f in sorted(glob.glob('_web3_wiki/*.md')):
    s = open(f, encoding='utf8').read()
    m = re.match(r'---\n(.*?)\n---\n(.*)', s, re.S)
    if not m:
        print('NO FRONT MATTER', f); continue
    fm, body = m.group(1), m.group(2)
    wid = re.search(r'^wiki_id:\s*(\S+)', fm, re.M).group(1)
    kind = (re.search(r'^kind:\s*(\S+)', fm, re.M) or [None, 'concept'])[1]
    docs[wid] = dict(f=f, fm=fm, body=body, s=s, kind=kind)
count = {k: sum(1 for d in docs.values() if d['kind'] == k) for k in ('path', 'term', 'concept')}
print(len(docs), 'entries', count)
problems = 0
def P(*a):
    global problems; problems += 1; print('  !', *a)
def ids_in(fm, key):
    m = re.search(r'^%s:\s*\[(.*?)\]' % key, fm, re.M)
    return [x.strip() for x in m.group(1).split(',') if x.strip()] if m else None
for wid, d in docs.items():
    f, fm, body, s, kind = d['f'], d['fm'], d['body'], d['s'], d['kind']
    if os.path.basename(f) != wid + '.md': P(f, 'filename != wiki_id')
    if kind not in LIMITS: P(wid, 'unknown kind', kind); continue
    need = ['layout: wiki-entry', 'wiki: web3', 'title:', 'summary:', 'description:', 'verified:',
            'permalink: /education/crypto/wiki/%s/' % wid, 'nav_active: education', 'order:', 'needs:', 'takeaways:']
    if kind == 'term':
        need += ['category:', 'related:', 'sources:']
        if wid != 'who-is-who': need += ['analogy:', 'confused:']
    elif kind == 'path':
        need += ['steps:', 'after:']
    else:
        need += ['category:', 'related:', 'sources:']
    for k in need:
        if not re.search(r'^%s' % re.escape(k), fm, re.M): P(wid, 'missing', k)
    for key in ('related', 'prereq'):
        for r in ids_in(fm, key) or []:
            if r not in docs: P(wid, key, 'not found:', r)
            elif key == 'prereq' and docs[r]['kind'] != 'term': P(wid, 'prereq is not a term:', r)
    if len(ids_in(fm, 'prereq') or []) > 3: P(wid, 'prereq > 3')
    if kind == 'path':
        steps = re.findall(r'^  - id:\s*(\S+)', fm, re.M)
        if len(steps) < 3: P(wid, 'steps < 3')
        for r in steps:
            if r not in docs: P(wid, 'step not found:', r)
    if kind == 'concept':
        title = re.search(r'^title:\s*(.*)$', fm, re.M).group(1)
        if re.search(r'[A-Za-z]{2,}', title) and not re.search(r'^plain_title:', fm, re.M):
            P(wid, 'title has latin letters but no plain_title')
    if kind == 'term':
        summ = re.search(r'^summary:\s*(.*)$', fm, re.M).group(1).strip('"')
        if len(summ) > 70: P(wid, 'term summary too long', len(summ))
    for l in re.findall(r"/education/crypto/wiki/([a-z0-9-]+)/", body):
        if l not in docs: P(wid, 'body link not found:', l)
    seen = {}
    for l in re.findall(r"\]\(\{\{ '/education/crypto/wiki/([a-z0-9-]+)/' \| relative_url \}\}\)", body):
        if l in docs and docs[l]['kind'] == 'term':
            seen[l] = seen.get(l, 0) + 1
    for l, n in seen.items():
        if n > 1: P(wid, 'term linked more than once:', l, n)
    for b in BAD:
        if b in s: P(wid, 'forbidden:', b)
    for b in BAD_BODY:
        if b in body or b in re.search(r'^title:.*$', fm, re.M).group(0): P(wid, 'forbidden in body/title:', b)
    if '｜' in s: P(wid, 'fullwidth bar')
    n = len(re.findall(r'[\u4e00-\u9fff]', body)); lo, hi = LIMITS[kind]
    if n < lo or n > hi: P(wid, 'body chars', n, 'expected', lo, hi)
    if re.search(r'^# ', body, re.M): P(wid, 'h1 in body')
    if '—' in body: P(wid, 'dash')
    il = re.search(r'^illus:\n  src:\s*(\S+)', fm, re.M)
    if il:
        p = il.group(1).lstrip('/')
        for q in (p, p.replace('.webp', '-768.webp')):
            if not os.path.exists(q): P(wid, 'illus file missing', q)
    fig = re.search(r'^figure:\n((?:  .*\n)+)', fm + '\n', re.M)
    if fig:
        blk = fig.group(1)
        for key, wk, hk in [('src', 'width', 'height'), ('src_m', 'width_m', 'height_m')]:
            mm = re.search(r'^  %s:\s*(\S+)' % key, blk, re.M)
            if not mm: P(wid, 'figure missing', key); continue
            path = mm.group(1).lstrip('/')
            if not os.path.exists(path): P(wid, 'figure file missing', path); continue
            vb = re.search(r'viewBox="\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)"', open(path, encoding='utf8').read())
            w, h = round(float(vb.group(1))), round(float(vb.group(2)))
            cw = re.search(r'^  %s:\s*(\d+)' % wk, blk, re.M); ch = re.search(r'^  %s:\s*(\d+)' % hk, blk, re.M)
            if not cw or not ch or int(cw.group(1)) != w or int(ch.group(1)) != h:
                if FIX:
                    nb = re.sub(r'^  %s:.*\n' % wk, '', blk, flags=re.M); nb = re.sub(r'^  %s:.*\n' % hk, '', nb, flags=re.M)
                    nb = re.sub(r'^(  %s:.*\n)' % key, r'\1' + '  %s: %d\n  %s: %d\n' % (wk, w, hk, h), nb, flags=re.M)
                    s = s.replace(blk, nb); blk = nb; open(f, 'w', encoding='utf8', newline='\n').write(s)
                    print('  fixed size', wid, key, w, h)
                else: P(wid, 'figure size mismatch', key, w, h)
    if kind != 'path' and not re.findall(r'^\s+url:\s*(https?://\S+)', fm, re.M) and wid != 'web2-web3-five-questions':
        P(wid, 'no external source url')
print('problems', problems)
sys.exit(1 if problems else 0)
