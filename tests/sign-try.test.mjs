/* 〈簽名〉頁讓讀者自己驗一次簽名。驗錯一次，整頁就在教錯的東西，所以拿 node:crypto 對照，再核對頁面上印的每一串。 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash, createPublicKey, createSign, createVerify, ECDH, generateKeyPairSync } from 'node:crypto';
import { verify } from '../assets/js/sign-try.js';

const PAGE = readFileSync(new URL('../education/crypto/learn/bitcoin-and-cryptography/signature/index.html', import.meta.url), 'utf8');
const pack = (key) => { const { x, y } = key.export({ format: 'jwk' }), [a, b] = [x, y].map((v) => Buffer.from(v, 'base64url').toString('hex').padStart(64, '0')); return (parseInt(b.at(-1), 16) & 1 ? '03' : '02') + a; };
const make = () => { const k = generateKeyPairSync('ec', { namedCurve: 'secp256k1' }); return { pub: pack(k.publicKey), sign: (t) => createSign('SHA256').update(t, 'utf8').sign({ key: k.privateKey, dsaEncoding: 'ieee-p1363' }).toString('hex') }; };
const official = (text, sig, pub) => {
  const raw = ECDH.convertKey(pub, 'secp256k1', 'hex', 'hex', 'uncompressed'), at = (i) => Buffer.from(raw.slice(2 + i * 64, 66 + i * 64), 'hex').toString('base64url');
  const key = createPublicKey({ key: { kty: 'EC', crv: 'secp256k1', x: at(0), y: at(1) }, format: 'jwk' });
  return createVerify('SHA256').update(text, 'utf8').verify({ key, dsaEncoding: 'ieee-p1363' }, Buffer.from(sig, 'hex'));
};

test('和 node:crypto 對照 80 把鑰匙：對的都過，改內容、換鑰匙、動一個字都不過', () => {
  for (let i = 0; i < 80; i++) {
    const a = make(), b = make(), text = `第 ${i} 號｜夕陽下的渡輪｜${'長'.repeat(i * 3)}`, sig = a.sign(text);
    assert.equal(verify(text, sig, a.pub), true, `第 ${i} 把`);
    assert.equal(verify(`${text}。`, sig, a.pub), false);
    assert.equal(verify(text, sig, b.pub), false);
    const at = (i * 7) % 128, bent = sig.slice(0, at) + (sig[at] === 'a' ? 'b' : 'a') + sig.slice(at + 1);
    assert.equal(verify(text, bent, a.pub), official(text, bent, a.pub)); assert.equal(verify(text, bent, a.pub), false);
  }
});

test('格式不對的簽名和鑰匙，一律不過，也不會出錯', () => {
  const k = make(), sig = k.sign('社展'), n = 'fffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141';
  for (const [s, p] of [['', k.pub], [sig.slice(2), k.pub], ['0'.repeat(128), k.pub], [n + sig.slice(64), k.pub], [sig.slice(0, 64) + n, k.pub], [sig, ''], [sig, `04${k.pub.slice(2)}`], [sig, `02${'f'.repeat(64)}`], [sig.toUpperCase().replace(/[0-9]/g, 'G'), k.pub]]) assert.equal(verify('社展', s, p), false);
});

const data = JSON.parse(PAGE.match(/<script type="application\/json">(.*?)<\/script>/s)[1]);
test('頁面上四種情況、兩把鑰匙，結果和文字對得上', () => {
  const want = [[true, false], [false, false], [false, true], [true, false]];
  data.cases.forEach((c, i) => ['boss', 'other'].forEach((who, j) => {
    assert.equal(verify(c.text, c.sig, data.keys[who]), want[i][j], `情況 ${i}、${who}`);
    assert.equal(official(c.text, c.sig, data.keys[who]), want[i][j]);
    assert.equal(/對不上|不過/.test(c[who]), !want[i][j], c[who]);
  }));
  assert.match(data.cases[0].text, /投稿人小芸/); for (const i of [1, 2, 3]) assert.match(data.cases[i].text, /投稿人阿哲/);
});

test('沒有 JavaScript 也看得到的那幾串，和第一種情況一致', () => {
  const [first] = data.cases, hash = createHash('sha256').update(first.text, 'utf8').digest('hex');
  const shown = (k) => PAGE.match(new RegExp(`data-sx="${k}">(.*?)</code>`, 's'))[1].replace(/<[^>]+>/g, '');
  assert.equal(shown('hash'), hash); assert.equal(shown('sig'), first.sig); assert.equal(shown('key'), `${data.keys.boss.slice(0, 10)}…${data.keys.boss.slice(-6)}`);
  assert.ok(PAGE.includes(`整筆指紋 ${hash.slice(0, 8)}`)); assert.ok(PAGE.includes(`簽名 ${first.sig.slice(0, 8)}…`)); assert.ok(PAGE.includes(`readonly>${first.text}</textarea>`));
});

test('頁面和程式裡都沒有私鑰', () => {
  const js = readFileSync(new URL('../assets/js/sign-try.js', import.meta.url), 'utf8');
  assert.doesNotMatch(PAGE + js, /BEGIN [A-Z ]*PRIVATE KEY|"d"\s*:|privateKey/);
});
