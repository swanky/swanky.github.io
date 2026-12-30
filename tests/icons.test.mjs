// 站上用到的 Bootstrap 圖示都要真的在 vendored 的 CSS 裡：名字打錯，畫面上就是一塊空白（2026-12-30〈讓它自己一直做〉有兩個）
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const have = new Set([...readFileSync(new URL('assets/vendor/bootstrap-icons/bootstrap-icons.css', root), 'utf8').matchAll(/\.(bi-[a-z0-9-]+)::before/g)].map((m) => m[1]));
const skip = new Set(['.git', '.gstack', '.jekyll-cache', '.playwright-mcp', '_site', 'docs', 'nft', 'node_modules', 'tests', 'tools', 'vendor']);
function* files(dir) {
  for (const e of readdirSync(new URL(dir, root), { withFileTypes: true })) {
    if (e.isDirectory()) { if (!skip.has(e.name)) yield* files(`${dir}${e.name}/`); } else if (/\.(html|md|yml|json|js)$/.test(e.name)) yield dir + e.name;
  }
}

test('用到的 Bootstrap 圖示都存在', () => {
  assert.ok(have.size > 1000, '沒讀到圖示清單，規則可能失效了');
  const bad = []; let used = 0;
  for (const f of files('./')) for (const [, n] of readFileSync(new URL(f, root), 'utf8').matchAll(/\bbi (bi-[a-z0-9-]*[a-z0-9])(?![a-z0-9-])/g)) { used += 1; if (!have.has(n)) bad.push(`${f}：${n}`); }
  assert.ok(used > 1000, `只找到 ${used} 個圖示，規則可能失效了`);
  assert.deepEqual([...new Set(bad)], []);
});
