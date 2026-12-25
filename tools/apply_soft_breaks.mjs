/**
 * 《金瓶梅》兩版的正文直接放在 _jinpingmei/*.html（不經過 content/ 匯入），特別長的段落由這支補上換行標記。
 * 只加空的 <span class="bk-soft"></span>，段落編號、文字、標點都不動；可重跑，改完正文再跑一次即可。
 * 其他書由 tools/import_book_chapters.mjs 在匯入時處理。
 *
 * 用法：node tools/apply_soft_breaks.mjs [--check]
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { SOFT_BREAK, withSoftBreaks } from './lib/soft-breaks.mjs';

export function chapterWithSoftBreaks(html) {
  return html.replace(/(<p id="p-\d{3}-\d{4}">)([\s\S]*?)(<\/p>)/g, (_, a, body, z) => a + withSoftBreaks(body) + z);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const check = process.argv.includes('--check');
  let changed = 0; let marks = 0;
  for (const f of readdirSync('_jinpingmei').filter((x) => x.endsWith('.html'))) {
    const path = join('_jinpingmei', f);
    const old = readFileSync(path, 'utf8');
    const now = chapterWithSoftBreaks(old);
    if (now.split(SOFT_BREAK).join('') !== old.split(SOFT_BREAK).join('')) throw new Error(`${f} 除了換行標記還有別的變動`);
    marks += now.split(SOFT_BREAK).length - 1;
    if (now === old) continue;
    changed += 1;
    if (!check) writeFileSync(path, now, 'utf8');
  }
  console.log(`《金瓶梅》換行標記共 ${marks} 處，${check ? '需要更新' : '更新'} ${changed} 回`);
  if (check && changed) process.exit(1);
}
