#!/usr/bin/env node
/**
 * 把寫真集的 960px 備援圖同步到另一個 repo（swanky/photo-fallbacks，網址 https://swanky.github.io/photo-fallbacks/）。
 *
 * 為什麼：GitHub Pages 單一網站上限 1GB。備援圖只在 Flickr 載不到時才用，卻佔了主站三分之一（2026-12-09：2,490 檔／344MB，
 * 每加一冊 +5MB）。圖檔仍留在本 repo（接收新寫真集的流程不變），但 _config.yml 把它們排除、不隨主站上線；
 * 改由 photo-fallbacks 這個 repo 的 Pages 提供，路徑相同、前面多一段 /photo-fallbacks。
 * 2026-12-25 起也放兩篇 2016 年攝影文的照片與李瓶兒兩本寫真集的備援圖（同一套規則，見 tools/flickr-static-map.mjs 的 HOSTED_ELSEWHERE）。
 *
 * 哪些檔：assets/data/flickr-fallbacks.json 裡以 /photo-fallbacks/ 開頭的值（由 tools/flickr-static-map.mjs 產生）。
 *
 * 用法：node tools/sync-photo-fallbacks.mjs          # 補上缺的或內容不同的檔並 push，再重寫 tools/photo-fallbacks-hosted.json
 *       node tools/sync-photo-fallbacks.mjs --check  # 只比對，不寫入、不 push；有落差以非零碼結束
 *
 * 接收新寫真集後的順序：node tools/flickr-static-map.mjs → node tools/sync-photo-fallbacks.mjs → npm test。
 * 不需要長駐的本機副本：每次用暫存目錄做「不下載圖檔」的淺層 clone，結束即刪。
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdtempSync, rmSync, mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';

const PREFIX = '/photo-fallbacks';
const REMOTE = 'https://github.com/swanky/photo-fallbacks.git';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = join(root, 'tools/photo-fallbacks-hosted.json');
const check = process.argv.includes('--check');
const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 1 << 28 });
const gitIn = (cwd, input, ...args) => execFileSync('git', args, { cwd, input, encoding: 'utf8', maxBuffer: 1 << 28 });

const wanted = [...new Set(Object.values(JSON.parse(readFileSync(join(root, 'assets/data/flickr-fallbacks.json'), 'utf8'))))]
  .filter(p => p.startsWith(PREFIX + '/')).map(p => p.slice(PREFIX.length + 1)).sort();
// 以 git blob 雜湊比對內容（與遠端 tree 的雜湊同一種演算法，位元組相同才會相等）
const localHash = new Map(gitIn(root, wanted.join('\n') + '\n', 'hash-object', '--stdin-paths').trim().split('\n').map((h, i) => [wanted[i], h]));

const work = mkdtempSync(join(tmpdir(), 'photo-fallbacks-'));
try {
  git(work, 'clone', '--quiet', '--depth', '1', '--filter=blob:none', '--no-checkout', REMOTE, '.');
  let hasHead = true;
  try { git(work, 'rev-parse', '--verify', '--quiet', 'HEAD'); } catch { hasHead = false; }
  const remoteHash = new Map();
  if (hasHead) {
    git(work, 'read-tree', 'HEAD');
    for (const line of git(work, 'ls-tree', '-r', 'HEAD').trim().split('\n')) {
      const m = /^\d+ blob ([0-9a-f]+)\t(.+)$/.exec(line);
      if (m) remoteHash.set(m[2], m[1]);
    }
  }
  const todo = wanted.filter(p => remoteHash.get(p) !== localHash.get(p));
  console.log(`fallbacks=${wanted.length} hosted=${wanted.length - todo.length} to_upload=${todo.length}`);
  if (check) {
    if (todo.length) { console.error(`NOT HOSTED: ${todo.slice(0, 5).join(', ')}${todo.length > 5 ? ' …' : ''}`); process.exitCode = 1; }
  } else {
    if (todo.length) {
      const extra = hasHead ? [] : ['.nojekyll', 'README.md', 'index.html'];
      if (!hasHead) {
        git(work, 'symbolic-ref', 'HEAD', 'refs/heads/main');
        writeFileSync(join(work, '.nojekyll'), '');
        writeFileSync(join(work, 'README.md'), '# photo-fallbacks\n\n[swanky.github.io](https://swanky.github.io/) 寫真集的備援圖：頁面圖片平常由 Flickr 提供，Flickr 載不到時才改用這裡的 960px 小圖。\n\n內容由主站 repo 的 `tools/sync-photo-fallbacks.mjs` 同步，請勿直接在這裡修改。\n');
        writeFileSync(join(work, 'index.html'), '<!doctype html>\n<html lang="zh-Hant-TW">\n<meta charset="utf-8">\n<meta name="robots" content="noindex">\n<meta http-equiv="refresh" content="0; url=https://swanky.github.io/photography/">\n<title>史旺基工作室｜攝影作品</title>\n<link rel="canonical" href="https://swanky.github.io/photography/">\n<p><a href="https://swanky.github.io/photography/">前往史旺基工作室的攝影作品</a></p>\n</html>\n');
      }
      for (const p of todo) {
        mkdirSync(dirname(join(work, p)), { recursive: true });
        copyFileSync(join(root, p), join(work, p));
      }
      for (let i = 0; i < todo.length; i += 200) git(work, 'add', '--', ...todo.slice(i, i + 200));
      if (extra.length) git(work, 'add', '--', ...extra);
      git(work, 'commit', '--quiet', '-m', `同步備援圖 ${todo.length} 張`);
      git(work, 'push', '--quiet', 'origin', 'HEAD:main');
      console.log(`pushed ${todo.length} files → ${git(work, 'rev-parse', '--short', 'HEAD').trim()}`);
    }
    // 對照清單：tests/deploy-size.test.mjs 用它確認「主站不上線的備援圖，一定已經放在 photo-fallbacks」
    writeFileSync(manifest, JSON.stringify(Object.fromEntries(wanted.map(p => [p, localHash.get(p)])), null, 0).replace(/","/g, '",\n"') + '\n');
    console.log(`wrote tools/photo-fallbacks-hosted.json (${wanted.length})`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
