/* 〈數位作品的授權與查證〉（/education/crypto/learn/photo-license/）查驗台的五份練習文件。
   產生兩把練習用鑰匙，簽好文件，寫到 _data/photo_license_signed.json。頁面會在瀏覽器裡用公鑰重新驗一次，不是照稿念。
   私鑰只留在記憶體，不存檔、不印出來。所以每跑一次，鑰匙和簽名都會換一組：只有要改文件內容或換照片時才跑。
   頁面上的說明文字在 _data/photo_license.yml，改說明不用重跑。

   照片固定兩張，都來自站主自己拍的 Pinky：
   - pinky-practice.jpg：720 × 720，JPEG 品質 88
   - pinky-resaved.jpg：把上面那個檔打開，用品質 80 再存一次。肉眼看不出差別，指紋完全不同

   用法：node tools/build-photo-license.mjs */
import { createHash, generateKeyPairSync, sign, webcrypto } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { check, keyCode } from '../assets/js/photo-license.js';

globalThis.crypto ??= webcrypto;
const root = new URL('../', import.meta.url), read = (f) => readFileSync(new URL(f, root));
const photo = (src) => { const b = read(src.slice(1)); return { src, bytes: b.length, sha: createHash('sha256').update(b).digest('hex') }; };
const photos = { original: photo('/assets/img/photo-license/pinky-practice.jpg'), resaved: photo('/assets/img/photo-license/pinky-resaved.jpg') };

const paper = (no, can, cannot) => [`照片授權書（練習用）第 ${no} 號`, '授權人：史旺基', '照片：pinky-practice.jpg', `檔案指紋：${photos.original.sha}`, `可以：${can}`, `不可以：${cannot}`, '日期：2026-12-29'].join('\n');
const two = paper(2, '印成商品販售，沒有期限', '單獨轉售照片檔'), one = paper(1, '放在自己的部落格，標示拍攝者', '印成商品販售');
const cut = one.replace('不可以：印成商品販售', '可以：印成商品販售'); // 只刪掉一個「不」字
if (cut.length !== one.length - 1) throw new Error('應該只少一個字');

const pair = () => generateKeyPairSync('ec', { namedCurve: 'P-256' }), owner = pair(), stranger = pair();
const jwk = (k) => { const { kty, crv, x, y } = k.publicKey.export({ format: 'jwk' }); return { kty, crv, x, y }; };
const seal = (text, k) => sign('sha256', Buffer.from(text), { key: k.privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64');

const keys = { owner: { jwk: jwk(owner) }, stranger: { jwk: jwk(stranger) } };
for (const k of Object.values(keys)) k.code = await keyCode(k.jwk);
const docs = {
  a: { text: two, sig: seal(two, owner), key: 'owner', photo: 'original' },
  b: { text: one, sig: seal(one, owner), key: 'owner', photo: 'original' },
  c: { text: cut, sig: seal(one, owner), key: 'owner', photo: 'original' },
  d: { text: two, sig: seal(two, stranger), key: 'stranger', photo: 'original' },
  e: { text: two, sig: '', key: 'owner', photo: 'resaved' },
};
docs.e.sig = docs.a.sig; // 授權書和 A 是同一份，只有照片換成轉傳過的
const out = { published: 'owner', keys, photos, docs };
for (const d of Object.values(docs)) d.want = await check(d, photos[d.photo].sha, out);
writeFileSync(new URL('_data/photo_license_signed.json', root), JSON.stringify(out, null, 1) + '\n');
for (const [id, d] of Object.entries(docs)) console.log(id, JSON.stringify(d.want));
console.log('鑰匙', keys.owner.code, '／', keys.stranger.code);
