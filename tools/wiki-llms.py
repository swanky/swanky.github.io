# 依 _web3_wiki/*.md 重新產生 llms.txt 裡 Web3 知識庫那一段。用法（repo 根目錄）：python -X utf8 tools/wiki-llms.py
# 描述一律取條目 front matter 的 description，不另外改寫。新增或修改條目後執行一次。
import re, glob
KIND = {'path': 0, 'term': 1, 'concept': 2}
CAT = {'basics': 0, 'agent-pay': 1, 'prediction': 2, 'rwa': 3, 'defi': 4, 'nft': 5}
rows = []
for f in glob.glob('_web3_wiki/*.md'):
    fm = open(f, encoding='utf8').read().split('---')[1]
    def g(k, d=None):
        m = re.search(r'^%s:\s*(.*)$' % k, fm, re.M)
        return m.group(1).strip().strip('"') if m else d
    kind = g('kind', 'concept')
    label = {'path': '情境', 'term': '名詞', 'concept': '觀念'}[kind]
    rows.append((KIND[kind], CAT.get(g('category', ''), 9), int(g('order', '99')), g('title'), g('wiki_id'), g('description'), label))
rows.sort()
idx = open('education/crypto/wiki/index.html', encoding='utf8').read().split('---')[1]
desc = re.search(r'^description:\s*(.*)$', idx, re.M).group(1).strip()
lines = ['- [Web3 知識庫](https://swanky.github.io/education/crypto/wiki/): ' + desc]
lines += ['- [%s｜%s](https://swanky.github.io/education/crypto/wiki/%s/): %s' % (lab, t, i, d) for _, _, _, t, i, d, lab in rows]
p = 'llms.txt'; raw = open(p, 'rb').read(); nl = '\r\n' if b'\r\n' in raw else '\n'
src = raw.decode('utf8').split(nl)
kept = [l for l in src if 'swanky.github.io/education/crypto/wiki/' not in l]
anchor = [i for i, l in enumerate(kept) if l.startswith('- [加密貨幣錢包和交易所差在哪？](https://swanky.github.io/education/crypto/learn/wallet-and-exchange/)')]
assert len(anchor) == 1, anchor
out = kept[:anchor[0] + 1] + lines + kept[anchor[0] + 1:]
open(p, 'wb').write(nl.join(out).encode('utf8'))
print('wiki lines', len(lines), 'removed', len(src) - len(kept), 'newline', repr(nl))
