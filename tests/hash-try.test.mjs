// 第 2 站〈比特幣與密碼學〉讀者自己算指紋的小工具：算法對不對、頁面上印的每一串是不是真的
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { sha256, diff, zeros, digits, dig, four } from '../assets/js/hash-try.js';

const node = (s) => createHash('sha256').update(s, 'utf8').digest('hex');
const page = (p) => readFileSync(new URL(`../education/crypto/learn/bitcoin-and-cryptography/${p}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n');
const plain = (s) => s.replace(/<[^>]+>/g, '');

test('SHA-256 和 Node.js 內建的逐組相同', () => {
  const parts = ['a', '社', '🐱', ' ', '。', '\n', 'é']; let n = 0;
  for (const c of parts) for (const len of [0, 1, 2, 13, 14, 18, 19, 21, 22, 27, 28, 31, 32, 54, 55, 56, 57, 62, 63, 64, 65, 118, 119, 120, 121, 127, 128, 129, 200, 1000]) { const s = c.repeat(len); assert.equal(sha256(s), node(s), `${JSON.stringify(c)} × ${len}`); n++; }
  let seed = 7; const next = () => (seed = (seed * 48271) % 2147483647);
  for (let i = 0; i < 200; i++) { const s = Array.from({ length: next() % 300 }, () => parts[next() % parts.length] + String.fromCodePoint(0x4e00 + (next() % 20000))).join(''); assert.equal(sha256(s), node(s)); n++; }
  assert.ok(n >= 300);
});

test('比對、數開頭的 0、收數字', () => {
  assert.deepEqual(diff('7e', '7f'), { at: [1], chars: 1, bits: 1 });
  assert.equal(diff(sha256('a'), sha256('a')).chars, 0);
  assert.equal(four('7'), '0111'); assert.equal(zeros('00a0'), 2); assert.equal(zeros('a00'), 0);
  for (const [a, b] of [['１３', '13'], [' 1,552 ', '1552'], ['007', '7'], ['0', '0'], ['', ''], ['十三', ''], ['-1', ''], ['1.5', ''], ['1234567890123', '']]) assert.equal(digits(a), b, a);
});

test('指紋頁：一開始就印著的兩串、不同的字數和位數', () => {
  const h = page('fingerprint/index.html'), text = [...h.matchAll(/<textarea id="hx-[ab]"[^>]*>([^<]*)<\/textarea>/g)].map((m) => m[1]);
  assert.equal(text.length, 2);
  const shown = [...h.matchAll(/data-hx="([ab])">(.*?)<\/code>/g)].map((m) => plain(m[2])), d = diff(sha256(text[0]), sha256(text[1]));
  assert.deepEqual(shown, text.map(node));
  assert.equal(+h.match(/data-hx="chars">(\d+)/)[1], d.chars); assert.equal(+h.match(/data-hx="bits">(\d+)/)[1], d.bits);
  for (const [k, i] of [['na', 0], ['nb', 1]]) assert.equal(+h.match(new RegExp(`data-hx="${k}">(\\d+)`))[1], [...text[i]].length);
  for (const s of ['好', '攝影社社規：'.repeat(200)]) assert.ok(plain(h).includes(node(s)), s.slice(0, 6));
});

test('指紋頁：三頁帳的指紋都算得出來，改了第 1 頁就一路對不上', () => {
  const h = page('fingerprint/index.html'), six = (s) => node(s).slice(0, 6);
  const p1 = '第 1 頁｜第 7 號：夕陽下的渡輪', p2 = (x) => `第 2 頁｜上一頁的指紋 ${x}｜第 8 號：雨後的操場`, p3 = (x) => `第 3 頁｜上一頁的指紋 ${x}｜第 9 號：校門口的貓`;
  const f1 = six(p1), f2 = six(p2(f1)), f3 = six(p3(f2)), g1 = six(p1.replace('渡輪', '渡船')), g2 = six(p2(g1));
  const steps = [...h.matchAll(/<ul class="fp-chain">(.*?)<\/ul>/gs)].map((m) => [...m[1].matchAll(/<li>(.*?)<\/li>/gs)].map((x) => [...x[1].matchAll(/<code[^>]*>(.*?)<\/code>/g)].map((c) => plain(c[1]))));
  assert.deepEqual(steps, [[[f1], [f1, f2], [f2, f3]], [[g1], [f1, f2], [f2, f3]], [[g1], [g1, g2], [f2, f3]]]);
  assert.ok(h.includes(`「${p1}」`) && h.includes(`「${p2(f1)}」`));
});

test('挖礦頁：印著的每一串、第一次試到幾個 0，都和實際算的一樣', () => {
  const h = page('mining/index.html'), line = h.match(/data-hash-try="mine"[^>]*data-line="([^"]+)"/)[1], all = plain(h);
  assert.equal(line, '社展帳第 3 頁｜試第 ');
  for (const [want, n] of [[1, 12], [2, 281], [3, 1552]]) { const r = dig(line, want); assert.equal(r.n, n); assert.ok(all.includes(node(line + n)), `接上 ${n}`); assert.ok(all.includes(`${(n + 1).toLocaleString('en-US')} 次`)); }
  for (const n of [0, 1, 2]) assert.ok(all.includes(node(line + n)));
  const shown = plain(h.match(/data-hx="hash">(.*?)<\/code>/)[1]), at = h.match(/<input[^>]*value="(\d+)"/)[1];
  assert.equal(shown, node(line + at));
});

test('挖礦頁：甲、乙兩台電腦搶同一頁，次數和開頭都是真的', () => {
  const h = page('mining/index.html'), rows = [...h.matchAll(/data-race="(甲|乙)" data-from="([^"]+)"/g)];
  assert.equal(rows.length, 2);
  for (const [, who, from] of rows) { const r = dig(from, 2); assert.ok(from.includes(`獎勵給${who}`)); assert.ok(h.includes(`第 ${r.tries} 次`), `${who} 第 ${r.tries} 次`); for (const n of [0, 1]) assert.ok(h.includes(node(from + n).slice(0, 6)), `${who} 接上 ${n}`); }
});
