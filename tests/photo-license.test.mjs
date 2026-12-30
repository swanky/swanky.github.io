// 〈數位作品的授權與查證〉：查驗台的五份文件真的算得出設計好的結果，真的那一筆（交易、原檔指紋、授權書原文）不會被改錯。
// 頁面用的計算（assets/js/photo-license.js 上半部）在這裡直接跑一次；畫面另外用瀏覽器看。
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, keyCode, match, passed, sells, signed, written } from '../assets/js/photo-license.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const data = JSON.parse(read('_data/photo_license_signed.json')), yml = read('_data/photo_license.yml'), page = read('education/crypto/learn/photo-license/index.html');
const sha = (p) => createHash('sha256').update(readFileSync(join(ROOT, p))).digest('hex');
const ids = ['a', 'b', 'c', 'd', 'e'], KEYS = ['who', 'kept', 'same', 'use'];

test('兩張練習照片的指紋，就是檔案算出來的', () => {
  for (const [k, p] of Object.entries(data.photos)) { assert.equal(sha(p.src), p.sha, k); assert.equal(readFileSync(join(ROOT, p.src)).length, p.bytes, k); }
  assert.notEqual(data.photos.original.sha, data.photos.resaved.sha);
});

test('五份文件當場重算，結果和設計的一樣，只有 A 能用', async () => {
  assert.deepEqual(Object.keys(data.docs), ids);
  for (const id of ids) assert.deepEqual(await check(data.docs[id], data.photos[data.docs[id].photo].sha, data), data.docs[id].want, `${id} 的結果和 want 不同，重跑 node tools/build-photo-license.mjs`);
  assert.deepEqual(ids.filter((id) => passed(data.docs[id].want)), ['a']);
  for (const k of Object.keys(data.keys)) assert.equal(await keyCode(data.keys[k].jwk), data.keys[k].code, k);
});

test('「少查一項，就會放過其中一份」是真的：四份各壞在不同的一項', async () => {
  const pub = data.keys[data.published].jwk, raw = {};
  for (const id of ids) { const d = data.docs[id], k = data.keys[d.key].jwk; raw[id] = { who: k.x === pub.x && k.y === pub.y, kept: await signed(d.text, d.sig, k), same: data.photos[d.photo].sha === written(d.text), use: sells(d.text) }; }
  const skip = Object.fromEntries(KEYS.map((x) => [x, ids.filter((id) => KEYS.every((k) => k === x || raw[id][k])).join('')]));
  assert.deepEqual(skip, { who: 'ad', kept: 'ac', same: 'ae', use: 'ab' });
});

test('改一個字、多一個空格，簽名都會對不上', async () => {
  const d = data.docs.b, k = data.keys.owner.jwk;
  assert.ok(await signed(d.text, d.sig, k));
  for (const t of [d.text.replace('不可以：', '可以：'), d.text.replace('第 1 號', '第 2 號'), d.text.replace('授權人：', '授權人： ')]) { assert.notEqual(t, d.text); assert.equal(await signed(t, d.sig, k), false); }
});

test('貼上授權書的指紋來比：整行、分段、大小寫都認得，不完整會說不完整', () => {
  const h = data.photos.original.sha, other = data.photos.resaved.sha;
  for (const t of [h, h.toUpperCase(), ` ${h}\n`, `檔案指紋：${h}`, `SHA-256: ${h}`, `sha256 ${h}`, h.match(/.{8}/g).join(' '), h.match(/.{8}/g).join('\n')]) assert.equal(match(h, t), 'same', t);
  assert.equal(match(h, other), 'diff'); assert.equal(match(h, `檔案指紋：${other}`), 'diff');
  for (const t of [h.slice(1), `${h}0`, '0968f4f0', '貓咪']) assert.equal(match(h, t), 'short', t);
  assert.equal(match(h, '  '), 'none');
});

test('網站上只有公鑰，沒有私鑰', () => {
  for (const [k, v] of Object.entries(data.keys)) assert.deepEqual(Object.keys(v.jwk).sort(), ['crv', 'kty', 'x', 'y'], k);
  assert.doesNotMatch(JSON.stringify(data), /"d":"[\w-]{20,}"/);
});

test('查驗台的說明每一句都在', () => {
  // YAML 會把沒加引號的 no、yes 讀成「否」「是」：2026-12-29 試做時，「退回」因此印成綠色，說明也不見
  assert.doesNotMatch(yml.replace(/^#.*$/gm, ''), /\b(no|yes|on|off)\b/, '鍵名和值都不要用 no／yes／on／off');
  for (const k of KEYS) assert.match(yml, new RegExp(`^  - \\{id: ${k}, q: [^,]+, ok: .+, bad: .+\\}$`, 'm'), k);
  const tone = Object.fromEntries(ids.map((id) => [id, yml.match(new RegExp(`^  - \\{id: ${id}, from: .+, stamp: .+, tone: (ok|mid|bad), why: .+\\}$`, 'm'))?.[1]]));
  assert.deepEqual(tone, { a: 'ok', b: 'mid', c: 'bad', d: 'bad', e: 'mid' });
  const css = read('assets/css/photo-license.css'); for (const t of ['ok', 'mid', 'bad']) assert.ok(css.includes(`.lic-dk__v[data-tone="${t}"]`), t);
});

test('真的那一筆：交易、原檔指紋和授權書原文沒有被改掉', () => {
  // 2026-12-29 逐項核對：交易直接問 Base 節點，指紋由原檔重算，原文對照 GMF 商店的授權書
  const pinky = '595f5c73c3d9c3f25d84365be9ffcebe98e859286776896cfac0c8eb38cd30f2';
  for (const s of ['https://basescan.org/tx/0xfed14707c74cf343e742858f3d3c27d592f739904c62e58b51c7d5cf366145b6', `SHA-256：${pinky}`, '授權人：史旺基（Swanky Hsiao），照片的拍攝者與著作權人', '在全世界、沒有期限地使用這張照片，商業或非商業用途都可以。', '其約定不明之部分，推定為未授權']) assert.ok(page.includes(s), s);
  assert.ok(read('assets/js/photo-license.js').includes(pinky));
  assert.doesNotMatch(page, /0x[0-9a-fA-F]{40}(?![0-9a-fA-F])/, '不放完整的錢包地址');
});

test('哪些是編的、哪些是真的，頁面有說清楚', () => {
  for (const s of ['市集是假設的情境', '練習用的授權書，不是真的授權。', '文件和鑰匙是練習用的，計算是真的。', '市集、史旺姬買照片和五份練習文件是本站編的。', '不是法律意見']) assert.ok(page.includes(s), s);
});

test('黃圈的數字只標授權書上的四個位置，三個道理不編號', () => {
  // 2026-12-31 訪客試讀：兩組 1、2、3 擺在一起，讀者以為要重記一次順序
  assert.doesNotMatch(page, /<i aria-hidden="true">[1-3]<\/i>/); assert.ok(page.includes('黃圈的 1 到 4，就是授權書上那四個位置。'));
});

test('ChatGPT 去買的那一段，和專欄寫的一致', () => {
  const post = read('_posts/2026-12-26-gmf-live-x402-store.md');
  for (const [a, b] of [['中間隔 13 秒', '它 13 秒就買好了'], ['設定每天最多花 10 美元', '我設一天 10 美元'], ['這家店只收到一筆，是史旺基自己買的', '買家和店家都是我']]) { assert.ok(page.includes(a), a); assert.ok(post.includes(b), b); }
});

test('手機上圖在文字下面，內文不能寫「右邊」「左邊」', () => {
  const text = page.replace(/\{%-? comment[\s\S]*?endcomment -?%\}/g, '').replace(/<[^>]+>/g, '');
  assert.doesNotMatch(text + yml.replace(/^#.*$/gm, ''), /[左右]邊/);
});

test('這一頁的樣式重設，不會蓋到共用的企業培訓帶', () => {
  // 2026-12-29：重設把帶子的內距改成 0，箭頭貼到畫面邊緣；網址、溢出、破圖檢查都看不出來
  const resets = read('assets/css/photo-license.css').match(/\.lic :where\([^)]*\)[^{]*/g); assert.ok(resets.length >= 9);
  assert.deepEqual(resets.filter((r) => !r.includes(':where(:not(.ez-band, .ez-band *))')), []); assert.match(page, /include education\/team-band\.html/);
});

test('連出去的站內頁都存在', () => {
  const urls = [...page.matchAll(/\{\{ '(\/(?:education|technical)\/[^']*?)(?:#[\w-]+)?' \| relative_url \}\}/g)].map((m) => m[1]);
  assert.ok(urls.length >= 6, `只抓到 ${urls.length} 個`);
  const has = (u) => existsSync(join(ROOT, u, 'index.html')) || existsSync(join(ROOT, `_web3_wiki/${u.split('/').at(-2)}.md`)) || existsSync(join(ROOT, `${u.slice(0, -1)}.html`)) || existsSync(join(ROOT, `_posts/2026-12-26-${u.split('/').at(-2)}.md`));
  assert.deepEqual(urls.filter((u) => !has(u)), []);
});
