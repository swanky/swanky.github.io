"""教育訓練區：替還在用全站預設分享圖的頁面產生自己的分享圖（1200×630 JPEG）。

兩種版型：
- 大廳與企業培訓頁：首屏主視覺（assets/img/edu/*.webp）滿版，標題放在插畫左邊留白的夜色裡。
- 其餘頁：上面是和主題有關的既有插畫或照片，下面夜色帶放標題；中間那條發光的線和頁面上的是同一條。
插畫只縮放、裁出要用的範圍，原圖不動；不另外生圖。

圖檔寫到 assets/img/edu/og/，網址 → 圖檔的對照寫到 _data/edu_og.json，由 _includes/head.html 套用。
頁面自己有 og_image 就以頁面的為準，不會做。

用法（需要本機 Chrome 或 Edge，和 Pillow、PyYAML）：
  python -X utf8 tools/build-edu-og.py                 全部重做
  python -X utf8 tools/build-edu-og.py --only w3-address se-*  只做這幾張（結尾 * 比對開頭），其他沿用
  python -X utf8 tools/build-edu-og.py --check         只檢查有沒有頁面漏掉（不產圖）
"""
import glob
import html
import json
import os
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets' / 'img' / 'edu' / 'og'
DATA = ROOT / '_data' / 'edu_og.json'
CHROME = [r'C:\Program Files\Google\Chrome\Application\chrome.exe', r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe']
W, H = 1200, 630
Z = {'ai': '#3f8cff', 'se': '#ffc23a', 'web3': '#1fe0a4', 'team': '#ffd257', 'hub': '#ffd257'}

# 大廳：網址 → (檔名, 主視覺, 區色, 小標, 標題（｜斷行）, 副標（｜斷行）)。標題和各頁首屏一致，tests/edu-zone.test.mjs 會對。
HALLS = {
    '/education/': ('hub', 'hub', 'hub', '史旺基・教育訓練', '把新技術，｜教到你的團隊｜真的會用', 'AI、軟體工程、Web3｜企業內訓與免費自學'),
    '/education/ai/': ('ai', 'ai', 'ai', 'AI 學習分享', '先會問，｜再學會驗收', '四站免費教材、知識庫、｜提示詞小抄'),
    '/education/software-engineering/': ('se', 'se', 'se', '軟體工程學習分享', '程式會動了，｜然後呢？', '八大主題、八課、｜真實事故與人物'),
    '/education/crypto/': ('web3', 'web3', 'web3', 'Web3 學習分享', '先弄懂｜鑰匙在誰手上', '自學教材、知識庫、互動實作'),
    '/education/agentic-engineering/': ('agentic', 'team', 'team', 'Agentic Engineering 企業培訓', '把 AI 寫得快，｜變成團隊｜交付得對', '工作坊、半天實作、九堂培訓'),
    '/education/crypto/enterprise/': ('enterprise', 'web3', 'web3', 'Web3 企業培訓', '公司要不要｜碰 Web3？', '主管、合規、產品團隊三條路徑'),
}

L, K, A = 'assets/img/web3-learn/', 'assets/img/web3-wiki/', 'assets/img/ai-learn/'
LAB = 'assets/img/agent-lab/cover.webp'
# 知識庫條目自己有插畫就用自己的；沒有的從同一個題目的教材插畫挑一張。
WEB3 = {
    'address': L + 'money-wallet-exchange/c3', 'agent-payee': LAB, 'agent-payment-gap': K + 'ai-agent', 'agent-payment-layers': L + 'money-wallet-exchange/h1',
    'agent-payment-routes': K + 'path-can-ai-spend-my-money', 'agent-payment-timeline': L + 'rwa-prediction-web3/c6', 'agent-payment-volume': K + 'path-ninety-percent-to-win',
    'brier-score': L + 'rwa-prediction-web3/c3', 'calibration': K + 'oracle-failures', 'card-payment-roles': K + 'term-token', 'compliant-token-standards': L + 'rwa-prediction-web3/c2',
    'cryptocurrency': L + 'money-wallet-exchange/c2', 'defi': L + 'defi-and-stablecoins/h1', 'defi-how-it-works': L + 'defi-and-stablecoins/c3', 'depin': K + 'hero',
    'eip-3009': K + 'term-private-key-signature', 'eip-erc': L + 'ethereum-tokens-nft/c3', 'election-night-prices': K + 'prediction-market', 'hit-rate-scorecard': L + 'rwa-prediction-web3/h1',
    'identity-and-authorization': L + 'ethereum-tokens-nft/c5', 'l1-l2-private-chains': K + 'term-blockchain', 'mpp': K + 'agent-wallet-limits', 'nft': L + 'ethereum-tokens-nft/c4',
    'prediction-market-history': K + 'wisdom-of-crowds', 'prediction-market-vs-casino': K + 'path-is-it-legal-to-look', 'prediction-platforms': K + 'prediction-market',
    'price-and-volume': K + 'path-ninety-percent-to-win', 'price-as-information': K + 'wisdom-of-crowds', 'protocol': L + 'ethereum-tokens-nft/c1', 'public-chains': L + 'ethereum-tokens-nft/h1',
    'rwa': L + 'rwa-prediction-web3/c1', 'settlement': L + 'bitcoin-and-cryptography/c3', 'smart-contract-security': K + 'term-smart-contract', 'stablecoin': L + 'defi-and-stablecoins/c1',
    'stablecoin-types': K + 'stablecoin-usdc', 'staking-bond': L + 'defi-and-stablecoins/c4', 'tie-rules': L + 'rwa-prediction-web3/c4', 'transaction-id': L + 'bitcoin-and-cryptography/c1',
    'uma-optimistic-oracle': K + 'term-oracle', 'web2-web3-five-questions': L + 'bitcoin-and-cryptography/c5', 'web3': L + 'rwa-prediction-web3/c5', 'who-is-who': K + 'hero',
    'who-refunds': K + 'payment-receipt-rights', 'why-on-chain': K + 'ledger-guarantees', 'win-probability-vs-vote-share': K + 'path-ninety-percent-to-win', 'x402': L + 'money-wallet-exchange/h1',
    'x402-quote': L + 'bitcoin-and-cryptography/c4', 'yes-no-shares': K + 'prediction-market',
}
AI = {
    'check-quotes': 'ai-basics/l3', 'connect-tools': 'ai-basics/m1', 'context': 'prompt-writing/r2', 'find-documents': 'coding-agent-basics/r1', 'meeting-notes': 'prompt-writing/k1',
    'private-data': 'skill-tour/d1', 'repeat-task': 'prompt-writing/h1', 'retry': 'prompt-writing/w1', 'skill-trigger': 'skill-tour/o1', 'stop-actions': 'skill-tour/l1',
    'token-cost': 'ai-basics/l2', 'verify-fix': 'coding-agent-basics/t1',
}
# 其他單頁：網址 → (檔名, 圖, 區色, 小標, 圖片垂直位置)
PAGES = {
    '/education/ai/wiki/': ('ai-wiki', A + 'ai-basics/h1.webp', 'ai', 'AI 學習分享', 1),
    '/education/crypto/wiki/': ('web3-wiki', K + 'hero.webp', 'web3', 'Web3 學習分享', 1),
    '/education/crypto/web3-essentials/': ('web3-essentials', K + 'path-start-from-zero.webp', 'web3', 'Web3 學習分享・文章導讀', 1),
    '/education/crypto/learn/wallet-and-exchange/': ('wallet-and-exchange', L + 'money-wallet-exchange/c4.webp', 'web3', 'Web3 學習分享・圖解', 1),
    '/education/crypto/learn/photo-license/': ('photo-license', 'assets/img/photo-license/hero.webp', 'web3', 'Web3 學習分享・互動實作', 45),
    '/education/crypto/soochow/': ('soochow', 'education/crypto/img/swanky_crypto_class.jpg', 'web3', '教學紀錄', 30),
    '/education/crypto/trading/': ('trading', 'education/crypto/img/swanky_crypto_class.jpg', 'web3', '歷史課程紀錄', 30),
    '/education/crypto/defi/': ('defi', 'education/crypto/img/swanky_crypto_class.jpg', 'web3', '歷史課程紀錄', 30),
    '/education/crypto/nft/': ('nft-course', 'assets/img/linkedin/nft-museum.jpg', 'web3', '歷史課程紀錄', 40),
}
# 主角在插畫下半部的：縮小一點、靠右放，看得到更多高度。slug → 露出的位置（百分比，0 是最上面）
WIDE = {'w3-eip-erc': 4, 'w3-stablecoin': 12, 'ai-repeat-task': 3}
# 整張插畫都要看得到的（金字塔、管線、桌上的證書就是主角），標題放左邊。軟體工程五篇圖解用 se_slug，PAGES 用檔名 → (大字（｜斷行）, 小字（｜斷行）)
SIDE = {
    'checking-vs-testing': ('分清檢查｜和測試', '才知道哪些｜該交給機器'), 'deployment-pipeline': ('部署管線', '程式上線前，｜要過哪幾關？'),
    'dora-metrics': ('DORA｜五項指標', '團隊交付｜快不快、穩不穩？'), 'essence-and-accident': ('打字變快｜之後', '難的那一半，｜為什麼還在？'),
    'photo-license': ('數位作品的｜授權與查證', '照片付了錢，｜就能印成貼紙賣嗎？'),
    'test-pyramid': ('測試金字塔', '自動測試｜為什麼要分三層？'),
}


def fm(path):
    t = Path(path).read_text(encoding='utf-8')
    m = re.match(r'^---\r?\n(.*?)\r?\n---', t, re.S)
    return yaml.safe_load(m.group(1)) if m else {}


def hook(desc):
    """說明的第一句如果是短問句，拿來當副標。"""
    m = re.match(r'^(.{6,30}？)', desc or '')
    return m.group(1) if m else ''


def jobs():
    out = []
    for u, (slug, art, z, k, t, s) in HALLS.items():
        out.append(dict(u=u, slug=slug, kind='hall', img=f'assets/img/edu/{art}.webp', z=z, k=k, t=t.split('｜'), s=s.split('｜'), alt=f'{k}：{t.replace("｜", "")}'))
    kinds = {'term': '名詞', 'path': '情境'}
    for f in sorted(glob.glob(str(ROOT / '_web3_wiki' / '*.md'))):
        d = fm(f)
        if d.get('og_image'):
            continue
        i = d['wiki_id']
        img = (d.get('illus') or {}).get('src', '').lstrip('/') or WEB3[i]
        img = img if img.endswith('.webp') else img + '.webp'
        k = 'Web3 知識庫・' + kinds.get(d.get('kind'), '觀念')
        out.append(dict(u=f'/education/crypto/wiki/{i}/', slug='w3-' + i, kind='page', img=img, z='web3', k=k, t=d['title'], s=hook(d.get('description')), y=1))
    for i, img in AI.items():
        d = fm(ROOT / 'education/ai/wiki' / i / 'index.html')
        if not d.get('og_image'):
            out.append(dict(u=f'/education/ai/wiki/{i}/', slug='ai-' + i, kind='page', img=A + img + '.webp', z='ai', k='AI 知識庫・' + d['topic'], t=d['title'], s='', y=1))
    for f in sorted(glob.glob(str(ROOT / 'education/software-engineering/*/index.md'))):
        d = fm(f)
        if d.get('layout') == 'se-diagram' and not d.get('og_image'):
            t, s = SIDE[d['se_slug']]
            out.append(dict(u=d['permalink'], slug='se-' + d['se_slug'], kind='side', img=d['illus']['src'].lstrip('/'), z='se', k='軟體工程・圖解', t=t.split('｜'), s=s.split('｜'), alt='軟體工程學習分享：' + d['title']))
    for u, (slug, img, z, k, y) in PAGES.items():
        p = ROOT / (u.strip('/') + '/index.html')
        d = fm(p if p.exists() else ROOT / (u.strip('/') + '.html'))
        if not d.get('og_image'):
            if slug in SIDE:
                t, s = SIDE[slug]
                out.append(dict(u=u, slug=slug, kind='side', img=img, z=z, k=k, t=t.split('｜'), s=s.split('｜'), alt=f"{k.split('・')[0]}：{d['title']}"))
            else:
                out.append(dict(u=u, slug=slug, kind='page', img=img, z=z, k=k, t=d['title'], s='', y=y))
    for j in out:
        if j['kind'] == 'page':
            j['alt'] = f"{j['k'].split('・')[0]}：{re.sub(r'<[^>]+>', '', j['t'])}"
    return out


def width(t):
    return sum(1 if ord(c) > 0x2e7f else .55 for c in t)


def card(j):
    e, z = html.escape, Z[j['z']]
    img = (ROOT / j['img']).as_uri()
    base = f'''<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600&display=block"><style>
*{{box-sizing:border-box}} html,body{{position:relative;margin:0;width:{W}px;height:{H}px;overflow:hidden;background:#070e30;color:#fff;font-family:"Microsoft JhengHei",sans-serif}}
h1{{margin:0;font-family:Fraunces,"Noto Serif TC",serif;font-weight:600;letter-spacing:.01em}} h1 span{{display:inline-block}}
.k{{display:flex;align-items:center;gap:14px;margin:0;font-size:{25 if j["kind"] == "hall" else 27}px;font-weight:700;white-space:nowrap;color:{z}}} .k i{{width:17px;height:17px;border-radius:50%;background:{z};box-shadow:0 0 0 6px {z}40,0 0 24px {z}}}
.by{{color:#aeb9e6;font-size:23px;font-weight:700}}'''
    if j['kind'] == 'hall':
        return base + f'''
.a{{position:absolute;inset:0;background:url("{img}") 50% 42%/cover}} .a::after{{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,10,38,.92) 0,rgba(5,10,38,.6) 34%,transparent 56%)}}
.t{{position:absolute;left:60px;top:0;bottom:0;width:400px;display:flex;flex-direction:column;justify-content:center}}
h1{{margin-top:24px;font-size:{min(70, int((364 if j['slug'] == 'web3' else 388) / max(map(width, j['t']))))}px;line-height:1.3;white-space:nowrap;text-shadow:0 4px 40px rgba(3,8,34,.9)}} h1 b{{display:block;font-weight:600}}
.s b{{display:block;font-weight:400;white-space:nowrap}} .s{{margin:26px 0 0;font-size:26px;line-height:1.6;color:#dfe6ff;text-shadow:0 2px 18px #03082a}} .by{{position:absolute;left:0;bottom:44px}}
</style></head><body><div class="a"></div><div class="t"><p class="k"><i></i>{e(j['k'])}</p><h1>{''.join('<b>' + e(x) + '</b>' for x in j['t'])}</h1><p class="s">{''.join('<b>' + e(x) + '</b>' for x in j['s'])}</p><span class="by">swanky.github.io</span></div></body></html>'''
    if j['kind'] == 'side':
        return base + f'''
.a{{position:absolute;right:0;top:0;width:810px;height:540px;background:url("{img}") 0 0/cover}} .a::after{{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#070e30,transparent 90px)}}
.l{{position:absolute;left:0;right:0;top:538px;height:5px;border-radius:4px;background:linear-gradient(90deg,{z}00,{z} 12%,#fff6d8 46%,{z} 78%,{z}00);box-shadow:0 0 26px 3px {z}aa}}
.t{{position:absolute;left:52px;top:0;height:538px;width:352px;display:flex;flex-direction:column;justify-content:center}} b{{display:block;font-weight:inherit;white-space:nowrap}}
h1{{margin-top:24px;font-size:{min(80, int(346 / max(map(width, j['t']))))}px;line-height:1.26}} .s{{margin:24px 0 0;font-size:32px;line-height:1.55;color:#dfe6ff}} .by{{position:absolute;left:52px;right:52px;bottom:24px;display:flex;justify-content:space-between}}
</style></head><body><div class="a"></div><div class="l"></div><div class="t"><p class="k"><i></i>{e(j['k'])}</p><h1>{''.join('<b>' + e(x) + '</b>' for x in j['t'])}</h1><p class="s">{''.join('<b>' + e(x) + '</b>' for x in j['s'])}</p></div><p class="by"><span>swanky.github.io</span><span>史旺基</span></p></body></html>'''
    t = re.sub(r'<[^>]+>', '', j['t']).split('｜')[0]
    n = width(t)
    size = 66 if n <= 13 else 54 if n <= 19 else 46 if n <= 44 else 40
    sub = f'<p class="s">{e(j["s"])}</p>' if j['s'] and n <= 19 else ''
    # 標題在標點後斷行，不把詞切成兩半
    parts = ''.join(f'<span>{e(p)}</span>' for p in re.findall(r'[^，：、？。；]+[，：、？。；]?|[，：、？。；]', t)) if n > 13 else e(t)
    wide = j['slug'] in WIDE
    top = 440 if wide else 408
    bg = f'url("{img}") 100% {WIDE[j["slug"]]}%/960px auto no-repeat' if wide else f'url("{img}") 50% {j["y"]}%/cover'
    side = 'linear-gradient(90deg,#070e30 240px,transparent 360px),' if wide else ''
    return base + f'''
.a{{position:absolute;left:0;right:0;top:0;height:{top}px;background:{bg}}} .a::after{{content:"";position:absolute;inset:0;background:{side}linear-gradient(transparent {top - 110}px,#070e30)}}
.l{{position:absolute;left:0;right:0;top:{top - 3}px;height:5px;border-radius:4px;background:linear-gradient(90deg,{z}00,{z} 12%,#fff6d8 46%,{z} 78%,{z}00);box-shadow:0 0 26px 3px {z}aa}}
.b{{position:absolute;left:64px;right:64px;top:{top + 2}px;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:12px;padding-bottom:12px}}
.r{{display:flex;justify-content:space-between;align-items:center}} h1{{font-size:{size}px;line-height:1.28}} .s{{margin:0;font-size:27px;color:#cdd7ff}}
</style></head><body><div class="a"></div><div class="l"></div><div class="b"><div class="r"><p class="k"><i></i>{e(j['k'])}</p><span class="by">史旺基</span></div><h1>{parts}</h1>{sub}</div></body></html>'''


def render(chrome, j, tmp):
    from PIL import Image
    page, png, prof = Path(tmp) / f"{j['slug']}.html", Path(tmp) / f"{j['slug']}.png", Path(tmp) / f"p-{j['slug']}"
    assert (ROOT / j['img']).exists(), j['img']
    page.write_text(card(j), encoding='utf-8')
    subprocess.run([chrome, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files', '--no-first-run',
                    f'--user-data-dir={prof}', '--virtual-time-budget=6000', f'--window-size={W},{H + 120}', f'--screenshot={png}', page.as_uri()], check=True, capture_output=True, timeout=90)
    OUT.mkdir(parents=True, exist_ok=True)
    out = OUT / f"{j['slug']}.jpg"
    Image.open(png).convert('RGB').crop((0, 0, W, H)).save(out, 'JPEG', quality=84, optimize=True, progressive=True)
    return out


def main():
    J = jobs()
    if '--check' in sys.argv:
        d = json.loads(DATA.read_text(encoding='utf-8'))
        miss = [j['u'] for j in J if j['u'] not in d or not (ROOT / d[j['u']]['i'].lstrip('/')).exists()]
        print('分享圖 OK' if not miss else '缺分享圖：' + '、'.join(miss))
        sys.exit(1 if miss else 0)
    only = sys.argv[sys.argv.index('--only') + 1:] if '--only' in sys.argv else []
    chrome = next((c for c in CHROME if os.path.exists(c)), None) or sys.exit('找不到 Chrome／Edge')
    todo = [j for j in J if not only or any(o == j['slug'] or (o.endswith('*') and j['slug'].startswith(o[:-1])) for o in only)]
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp, ThreadPoolExecutor(4) as ex:
        n = sum(p.stat().st_size for p in ex.map(lambda j: render(chrome, j, tmp), todo))
    DATA.write_text(json.dumps({j['u']: {'i': f"/assets/img/edu/og/{j['slug']}.jpg", 'a': j['alt']} for j in J}, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f'{len(todo)} 張，共 {n / 1048576:.1f} MB；{DATA.relative_to(ROOT).as_posix()} {len(J)} 筆')


if __name__ == '__main__':
    main()
