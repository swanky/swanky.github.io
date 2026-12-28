import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFileSync(join(root, path), 'utf8');
const config = read('_config.yml');
const accounts = read('_data/social_links.yml');
const email = config.match(/^email: (\S+)$/m)[1];
const profiles = [...accounts.matchAll(/^  url: (https:\/\/\S+)$/gm)].map(m => m[1]);

test('專欄發布日期採台北時區，本機與 Pages 從同一份設定建置', () => {
  assert.deepEqual(config.match(/^timezone:.*$/gm), ['timezone: Asia/Taipei']);
});

// 讀取 Jekyll 頁面及自有程式。獨立 NFT 站與外部平台的歷史存檔不經 Liquid。
function* sources(dir = '') {
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    const name = entry.name;
    const path = dir ? dir + '/' + name : name;
    if (name.startsWith('.')) continue;
    if (entry.isDirectory()) {
      if (dir === 'assets' && name !== 'js') continue;
      if (!dir && ['_data', '_site', 'audit', 'docs', 'drafts', 'node_modules', 'tests', 'tools', 'vendor', 'nft', 'Users'].includes(name)) continue;
      yield* sources(path);
    } else if (entry.isFile() && (/\.(html|js|mjs)$/.test(name) || path === 'llms.txt' || path.startsWith('_posts/') && name.endsWith('.md'))) {
      yield [path, read(path)];
    }
  }
}

test('設定變更要能傳到頁面，避免聯絡信箱、公開帳號、專站和外部服務代碼散落', () => {
  assert.match(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  assert.ok(profiles.length >= 7 && profiles.length === new Set(profiles).size);
  const duplicates = [];
  const serviceIds = ['ga_measurement_id', 'forminit_id'].map(key => {
    const value = config.match(new RegExp('^' + key + ': (\\S+)$', 'm'))[1];
    assert.match(value, /^[\w-]+$/);
    return value;
  });
  const families = new Set();
  for (const [file, source] of sources()) {
    families.add(file.split('/')[0]);
    if ([email, ...serviceIds].some(value => source.includes(value)) || /https?:\/\/[^/\s]+\.chatgpt\.site\b/i.test(source)) duplicates.push(file);
    // 文章引用的貼文、相簿或影片有自己的網址，僅檢查帳號入口。
    for (const profile of profiles) {
      if (source.includes('href="' + profile + '"') || source.includes('href="' + profile + '?') ||
          source.includes('"' + profile + '"')) duplicates.push(file);
    }
  }
  for (const dir of ['assets', '_includes', '_layouts', 'contact', 'index.html', 'llms.txt']) assert.ok(families.has(dir), dir);
  assert.deepEqual(duplicates, []);
});

test('寄信和社群設定同時供訪客及結構化資料使用', () => {
  assert.match(read('_includes/head.html'), /name="site-contact" content="{{ site\.email \| escape }}"/);
  assert.match(read('llms.txt'), /layout: null[\s\S]*{{ site\.email }}/);
  assert.equal((read('index.html').match(/"email": {{ site\.email \| jsonify }}/g) || []).length, 2);
  assert.equal((read('index.html').match(/"sameAs": {{ home_profiles \| jsonify }}/g) || []).length, 2);
  for (const page of ['story/index.html', 'story/classic/index.html']) {
    assert.match(read(page), /"sameAs": {{ site\.data\.social_links \| map: "url" \| jsonify }}/);
  }
});

test('獨立 NFT 靜態頁的社群網址要與主站一致', () => {
  const byId = new Map(accounts.split(/^- name: /m).slice(1).map(record =>
    [record.match(/^  id: (\w+)$/m)[1], record.match(/^  url: (\S+)$/m)[1]]));
  const pages = {
    'nft/index.html': ['twitter', 'flickr', 'youtube'],
    'nft/collection/index.html': ['twitter'],
    'nft/oursong/index.html': ['youtube', 'facebook', 'twitter', 'linkedin', 'flickr', 'pinterest']
  };
  for (const [file, ids] of Object.entries(pages)) {
    const html = read(file);
    for (const id of ids) assert.ok(html.includes('href="' + byId.get(id) + '"'), file + ' ' + id);
  }
});
