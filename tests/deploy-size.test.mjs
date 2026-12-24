import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (relativePath) => readFileSync(join(ROOT, relativePath), 'utf8');

// 2026-11-07：部署產物 1653MB 超過 GitHub Pages 1GB 準則而逾時，寫真集原尺寸 webp 改為不部署（_config.yml exclude）。
const EXCLUDED_FULL_SIZE = [
  /^\/assets\/img\/photography\/[^/]+\/[0-9]{2}\.webp$/,
  /^\/assets\/img\/photography\/[^/]+\/[A-Z]{3}-[0-9]{2}\.webp$/,
];

// 2026-12-09：-960 備援圖也不隨主站部署（主站 1049MB，超過 Pages 1GB 上限），改由 swanky/photo-fallbacks 提供；
// 備援對照的值加 /photo-fallbacks 前綴。這兩條規則要與 _config.yml exclude、tools/flickr-static-map.mjs 的 HOSTED_ELSEWHERE 一致。
const HOSTED_PREFIX = '/photo-fallbacks';
const HOSTED_ELSEWHERE = [
  /^\/assets\/img\/photography\/[^/]+\/[0-9]{2}-960\.webp$/,
  /^\/assets\/img\/photography\/[^/]+\/[A-Z]{3}-[0-9]{2}-960\.webp$/,
  // 2026-12-25：兩篇 2016 年的攝影文與李瓶兒兩本寫真集。img_00001 是那兩篇的封面，頁面直接用，留在主站
  /^\/assets\/img\/old\/2016-0[23]-10\/img_000[1-9][0-9]\.jpg$/,
  /^\/assets\/img\/old\/2016-0[23]-10\/img_0000[2-9]\.jpg$/,
  /^\/jinpingmei\/photobook\/li-pinger-no-hurry\/images\/LP36-[0-9]{2}\.webp$/,
  /^\/jinpingmei\/photobook\/li-pinger-vessel-of-light\/images\/VL20-[0-9]{2}\.webp$/,
];
const localPath = (p) => (p.startsWith(HOSTED_PREFIX + '/') ? p.slice(HOSTED_PREFIX.length) : p);
const SYNC_HINT = '先跑 node tools/flickr-static-map.mjs，再跑 node tools/sync-photo-fallbacks.mjs（把備援圖推到 swanky/photo-fallbacks 並更新 tools/photo-fallbacks-hosted.json）';

test('_config.yml excludes full-size photobook webp', () => {
  const config = read('_config.yml');
  assert.match(config, /- "assets\/img\/photography\/\*\/\[0-9\]\[0-9\]\.webp"/);
  assert.match(config, /- "assets\/img\/photography\/\*\/\[A-Z\]\[A-Z\]\[A-Z\]-\[0-9\]\[0-9\]\.webp"/);
});

test('Flickr CDN-error fallbacks never point at undeployed full-size files', () => {
  const fallbacks = JSON.parse(read('assets/data/flickr-fallbacks.json'));
  const bad = Object.values(fallbacks).filter((p) => EXCLUDED_FULL_SIZE.some((re) => re.test(p)));
  assert.deepEqual(bad, [], `備援指向不部署的原尺寸檔：${bad.slice(0, 5).join(', ')}`);
  const missing = Object.values(fallbacks).filter((p) => !existsSync(join(ROOT, localPath(p).slice(1))));
  assert.deepEqual(missing, [], `備援指向不存在的檔：${missing.slice(0, 5).join(', ')}`);
});

test('every PDF excluded from the deploy is served from a Release, and every tracked PDF is either', () => {
  // 2026-11-07：PDF 走 GitHub Releases，不進部署產物；漏對照的話下載按鈕會指向不部署的檔而 404。
  const config = read('_config.yml');
  const excluded = new Set([...config.matchAll(/^ {2}- "((?:assets\/downloads|jinpingmei\/photobook)\/[^"]+\.pdf)"\s*$/gm)].map((m) => `/${m[1]}`));
  const hosted = JSON.parse(read('_data/photography_downloads.json'));
  for (const p of excluded) assert.match(hosted[p] || '', /^https:\/\/github\.com\/swanky\/swanky\.github\.io\/releases\/download\//, `不部署但沒有 Release 對照：${p}`);
  for (const [p, url] of Object.entries(hosted)) {
    assert.ok(excluded.has(p), `已有 Release 卻仍部署：${p}`);
    assert.ok(url.endsWith('/' + p.split('/').pop()), `Release 檔名不符：${p}`);
  }
});

test('photobook pages link PDFs through the Release mapping', () => {
  // 直接寫 book.pdf | relative_url 會繞過 _data/photography_downloads.json。
  for (const f of ['jinpingmei/photobook/li-pinger-no-hurry/index.html', 'jinpingmei/photobook/li-pinger-vessel-of-light/index.html']) {
    assert.doesNotMatch(read(f), /pdfurl \| (relative|absolute)_url/, f);
    assert.match(read(f), /include photography\/download-url\.html path=pdfurl/, f);
  }
  for (const f of ['jinpingmei/photobook/beyond-the-frame/index.html', 'jinpingmei/photobook/pan-jinlian-she-sees-it-first/index.html', 'jinpingmei/photobook/pan-jinlian-tonight-she-opens/index.html', 'photography/nft-seven-eight/index.html', 'photography/swanky-ji-everyday-light/index.html', 'photography/swanky-ji-open-worlds/index.html']) {
    assert.doesNotMatch(read(f), /book\.pdf \| (relative|absolute)_url|secondary_url=book\.pdf/, f);
  }
});

test('Flickr CDN-error fallbacks are not listed in _config.yml exclude', () => {
  // 2026-11-07：舊 exclude 清單排掉的 -960 檔一度成為備援目標，正式站會 404。
  const excluded = new Set([...read('_config.yml').matchAll(/^ {2}- "([^"*[]+)"\s*$/gm)].map((m) => `/${m[1]}`));
  const fallbacks = JSON.parse(read('assets/data/flickr-fallbacks.json'));
  const bad = Object.values(fallbacks).filter((p) => excluded.has(p));
  assert.deepEqual(bad, [], `備援指向不部署的檔：${bad.slice(0, 5).join(', ')}`);
});

test('960px fallbacks excluded from the deploy are hosted in swanky/photo-fallbacks', () => {
  const config = read('_config.yml');
  assert.match(config, /- "assets\/img\/photography\/\*\/\[0-9\]\[0-9\]-960\.webp"/);
  assert.match(config, /- "assets\/img\/photography\/\*\/\[A-Z\]\[A-Z\]\[A-Z\]-\[0-9\]\[0-9\]-960\.webp"/);
  for (const glob of ['assets/img/old/2016-0[23]-10/img_000[1-9][0-9].jpg', 'assets/img/old/2016-0[23]-10/img_0000[2-9].jpg', 'jinpingmei/photobook/li-pinger-no-hurry/images/LP36-[0-9][0-9].webp', 'jinpingmei/photobook/li-pinger-vessel-of-light/images/VL20-[0-9][0-9].webp']) assert.ok(config.includes(`- "${glob}"`), `_config.yml 少了 ${glob}`);
  const values = Object.values(JSON.parse(read('assets/data/flickr-fallbacks.json')));
  // 被排除的檔一定要帶前綴（否則正式站 404）；帶前綴的一定是被排除的那批（否則主站白白多部署一份）。
  const unprefixed = values.filter((p) => !p.startsWith(HOSTED_PREFIX + '/') && HOSTED_ELSEWHERE.some((re) => re.test(p)));
  assert.deepEqual(unprefixed, [], `備援指向主站不部署的 -960 檔：${unprefixed.slice(0, 5).join(', ')}。${SYNC_HINT}`);
  const prefixed = values.filter((p) => p.startsWith(HOSTED_PREFIX + '/'));
  const stray = prefixed.filter((p) => !HOSTED_ELSEWHERE.some((re) => re.test(localPath(p))));
  assert.deepEqual(stray, [], `帶 /photo-fallbacks 前綴卻不在排除規則內：${stray.slice(0, 5).join(', ')}`);
  // 對照清單記錄「已推到 photo-fallbacks 的檔與內容雜湊」；本機檔的雜湊要相同，才代表那邊放的是同一張圖。
  const hosted = JSON.parse(read('tools/photo-fallbacks-hosted.json'));
  const paths = prefixed.map((p) => localPath(p).slice(1));
  const notHosted = paths.filter((p) => !hosted[p]);
  assert.deepEqual(notHosted, [], `還沒放到 photo-fallbacks：${notHosted.slice(0, 5).join(', ')}。${SYNC_HINT}`);
  // 已追蹤的檔直接讀 git 索引的雜湊（不必重算 344MB）；剛收進來還沒 git add 的檔才現算。
  const index = new Map(execFileSync('git', ['ls-files', '-s', '--', 'assets/img/photography', 'assets/img/old', 'jinpingmei/photobook'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 })
    .trim().split('\n').map((line) => { const m = /^\d+ ([0-9a-f]+) \d+\t(.+)$/.exec(line); return [m[2], m[1]]; }));
  const untracked = paths.filter((p) => !index.has(p));
  if (untracked.length) {
    const fresh = execFileSync('git', ['hash-object', '--stdin-paths'], { cwd: ROOT, input: untracked.join('\n') + '\n', encoding: 'utf8' }).trim().split('\n');
    untracked.forEach((p, i) => index.set(p, fresh[i]));
  }
  const changed = paths.filter((p) => hosted[p] !== index.get(p));
  assert.deepEqual(changed, [], `本機圖檔與 photo-fallbacks 上的不同：${changed.slice(0, 5).join(', ')}。${SYNC_HINT}`);
});

test('no page links straight to a fallback that is not deployed', () => {
  // 2026-12-09：這批圖主站不上線，頁面直接寫它的路徑會破圖（曾有一頁的放大圖連到 14-960.webp）。圖片請走 flickr/source.html／flickr/url.html。
  const files = execFileSync('git', ['ls-files', '--', '*.html', '*.md', '*.liquid'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 26 }).trim().split('\n');
  // 只抓「直接當網址輸出」的寫法（src／href 等屬性值，或接 relative_url／absolute_url）；當成 flickr/source.html 的 image= 參數傳入是正常用法。
  const direct = /(?:(?:src|srcset|href|content)=["'](?:\{\{-?\s*["'])?\/assets\/img\/photography\/[^/"'\s]+\/(?:[A-Z]{3}-)?[0-9]{2}-960\.webp|\/assets\/img\/photography\/[^/"'\s]+\/(?:[A-Z]{3}-)?[0-9]{2}-960\.webp["']\s*\|\s*(?:relative|absolute)_url)/;
  // 2026-12-25 搬走的四批：同樣只擋直接當網址輸出的寫法，也擋 front matter 的封面欄位。
  const name = '\\/(?:assets\\/img\\/old\\/2016-0[23]-10\\/img_000(?:[1-9][0-9]|0[2-9])\\.jpg|jinpingmei\\/photobook\\/li-pinger-(?:no-hurry\\/images\\/LP36|vessel-of-light\\/images\\/VL20)-[0-9]{2}\\.webp)';
  const moved = new RegExp(`(?:(?:src|srcset|href|content)=["'](?:\\{\\{-?\\s*["'])?|^(?:cover_image|og_image|image):\\s*["']?)${name}|${name}["']\\s*\\|\\s*(?:relative|absolute)_url`, 'm');
  const bad = files.filter((f) => {
    if (f.startsWith('docs/') || !existsSync(join(ROOT, f))) return false;
    const src = read(f); // 先用純文字找，找到才跑規則：四千多個檔直接跑要十幾秒
    return (src.includes('-960.webp') && direct.test(src)) || (/\/(?:img_000|LP36-|VL20-)/.test(src) && moved.test(src));
  });
  assert.deepEqual(bad, [], `直接引用了主站不部署的備援圖：${bad.slice(0, 5).join(', ')}`);
});
