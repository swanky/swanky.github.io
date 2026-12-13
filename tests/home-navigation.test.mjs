import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFileSync(join(root, file), 'utf8');
const homeLink = /href="{{ '\/' \| relative_url }}"/;

test('遊戲頁的主站與金瓶梅宇宙入口都在收合選單外', () => {
  const header = read('games/plum/index.html').split('</header>')[0].split('<header class="mast">')[1];
  const direct = header.replace(/<nav\b[\s\S]*?<\/nav>/g, '');
  assert.match(direct, homeLink);
  assert.match(direct, /href="{{ '\/jinpingmei\/' \| relative_url }}"/);
});

test('金瓶梅的頂欄與共讀頁在正文前提供回主站入口', () => {
  assert.match(read('_includes/jinpingmei/home-link.html'), homeLink);
  for (const dir of ['_layouts', 'jinpingmei']) {
    for (const file of readdirSync(join(root, dir), { recursive: true })) {
      if (!file.endsWith('.html')) continue;
      const header = read(join(dir, file)).split(/<main\b/)[0];
      if (!header.includes('class="jpm-topbar"') && !header.includes('aria-label="金瓶梅宇宙"')) continue;
      assert.ok(header.includes('include jinpingmei/home-link.html') || homeLink.test(header), file);
    }
  }
});

test('NFT 各層導覽的回主站連結解析到站台根目錄', () => {
  const dir = join(root, 'nft');
  for (const file of readdirSync(dir, { recursive: true })) {
    if (!file.endsWith('.html')) continue;
    const nav = read(join('nft', file)).match(/<nav class="nav"[\s\S]*?<\/nav>/)?.[0];
    if (!nav) continue;
    const href = nav.match(/<a class="nav__home" href="([^"]+)">回主站<\/a>/)?.[1];
    assert.ok(href, file);
    assert.equal(relative(root, resolve(dir, file, '..', href)), '', file);
  }
});
