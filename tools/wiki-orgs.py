"""把 _data/web3_wiki_orgs.yml 的出處同步進 _web3_wiki/who-is-who.md 的 sources 與 description 的名字數。
用法：python -X utf8 tools/wiki-orgs.py
"""
import re, yaml
d = yaml.safe_load(open('_data/web3_wiki_orgs.yml', encoding='utf-8'))
orgs = [o for g in d['groups'] for o in g['orgs']]
p = '_web3_wiki/who-is-who.md'
s = open(p, encoding='utf-8').read()
head, fm, body = s.split('---', 2)
i = fm.index('sources:')
src = 'sources:\n' + ''.join(
    '  - name: %s\n    url: %s\n    note: %s\n' % (yaml.safe_dump(o['name'], allow_unicode=True).strip().split('\n')[0], o['source'], yaml.safe_dump(o['checked'], allow_unicode=True, width=10000).strip().split('\n')[0])
    for o in orgs)
fm = fm[:i] + src
fm = re.sub(r'用名字查 \d+ 個', '用名字查 %d 個' % len(orgs), fm)
open(p, 'w', encoding='utf-8', newline='').write(head + '---' + fm + '---' + body)
print('orgs', len(orgs))
