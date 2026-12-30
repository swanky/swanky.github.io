/* 第 2 站第二幕〈簽名〉裡，讀者當一次社員：拿登記、簽名、公開金鑰，自己驗一次過不過。
   驗的是比特幣用的那一種簽名（橢圓曲線 secp256k1 的 ECDSA，先算 SHA-256）。瀏覽器內建的 crypto.subtle 不支援這條曲線，
   所以自己寫驗證這一半；tests/sign-try.test.mjs 拿 node:crypto 產生的簽名逐組對照，頁面上印的那幾串也一起核對。
   這裡只會「驗」，不會「簽」，也沒有任何私鑰。打進去的字只在這個瀏覽器裡算，不存、不傳。
   第一個情況的內容和結果先寫在 HTML，沒有 JavaScript 也讀得到。 */
import { sha256 } from './hash-try.js';

const P = 2n ** 256n - 2n ** 32n - 977n, N = 0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n;
const G = [0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n, 0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n, 1n];
const mod = (a, m = P) => { const r = a % m; return r < 0n ? r + m : r; };
const inverse = (a, m) => { let r0 = m, r1 = mod(a, m), t0 = 0n, t1 = 1n; while (r1) { const q = r0 / r1; [r0, r1] = [r1, r0 - q * r1]; [t0, t1] = [t1, t0 - q * t1]; } return mod(t0, m); };
const power = (a, e) => { let r = 1n; for (let b = mod(a); e; e >>= 1n, b = mod(b * b)) if (e & 1n) r = mod(r * b); return r; };

/* 曲線上的點用 [X, Y, Z] 記（Jacobian 座標），省掉每一步都要做的除法；null 是無窮遠點 */
const twice = (p) => {
  if (!p || !p[1]) return null;
  const [x, y, z] = p, a = mod(x * x), b = mod(y * y), c = mod(b * b), d = mod(2n * ((x + b) * (x + b) - a - c)), e = 3n * a, x3 = mod(e * e - 2n * d);
  return [x3, mod(e * (d - x3) - 8n * c), mod(2n * y * z)];
};
const plus = (p, q) => {
  if (!p) return q; if (!q) return p;
  const pz = mod(p[2] * p[2]), qz = mod(q[2] * q[2]), u = mod(p[0] * qz), s = mod(p[1] * q[2] * qz), h = mod(q[0] * pz - u), r = mod(q[1] * p[2] * pz - s);
  if (!h) return r ? null : twice(p);
  const hh = mod(h * h), hhh = mod(h * hh), v = mod(u * hh), x3 = mod(r * r - hhh - 2n * v);
  return [x3, mod(r * (v - x3) - s * hhh), mod(h * p[2] * q[2])];
};
/* 公開金鑰：02 或 03 開頭，加上 64 個字的 x；y 由曲線 y² ＝ x³ ＋ 7 算回來 */
const point = (hex) => {
  if (!/^0[23][0-9a-f]{64}$/.test(hex)) return null;
  const x = BigInt(`0x${hex.slice(2)}`), yy = mod(x * x * x + 7n); if (x >= P) return null;
  let y = power(yy, (P + 1n) / 4n); if (mod(y * y) !== yy) return null;
  if ((y & 1n) !== BigInt(hex[1] === '3' ? 1 : 0)) y = P - y;
  return [x, y, 1n];
};

/* 內容、簽名（r、s 各 64 個字接起來）、公開金鑰，三樣對不對得上 */
export function verify(text, sig, key) {
  const q = point(key); if (!q || !/^[0-9a-f]{128}$/.test(sig)) return false;
  const r = BigInt(`0x${sig.slice(0, 64)}`), s = BigInt(`0x${sig.slice(64)}`); if (!r || !s || r >= N || s >= N) return false;
  const w = inverse(s, N), a = mod(BigInt(`0x${sha256(text)}`) * w, N), b = mod(r * w, N), both = plus(G, q); let at = null;
  for (let i = 255n; i >= 0n; i--) { at = twice(at); const x = (a >> i) & 1n, y = (b >> i) & 1n; if (x || y) at = plus(at, x && y ? both : x ? G : q); }
  if (!at) return false;
  const z = inverse(at[2], P); return mod(mod(at[0] * mod(z * z)), N) === r;
}

const start = () => document.querySelectorAll('[data-sign-try]').forEach((w) => {
  const q = (k) => w.querySelector(`[data-sx="${k}"]`), text = w.querySelector('textarea'), data = JSON.parse(w.querySelector('script[type="application/json"]').textContent);
  const rows = (box, s) => box.replaceChildren(...s.match(/.{1,32}/g).map((x) => { const e = document.createElement('span'); e.textContent = x; return e; }));
  const pick = [...w.querySelectorAll('[data-case]')]; let now = data.cases[0], timer;
  const run = (tell) => {
    const who = w.querySelector('input[name="sx-key"]:checked').value, ok = verify(text.value, now.sig, data.keys[who]), same = text.value === now.text;
    rows(q('hash'), sha256(text.value)); rows(q('sig'), now.sig); q('key').textContent = `${data.keys[who].slice(0, 10)}…${data.keys[who].slice(-6)}`;
    pick.forEach((b) => b.setAttribute('aria-pressed', String(same && data.cases[+b.dataset.case] === now)));
    w.dataset.ok = ok ? 'yes' : 'no'; q('say').textContent = ok ? '過' : '不過';
    q('why').textContent = same ? now[who] : ok ? '內容和當初簽的那一份一模一樣，所以過了。' : verify(now.text, now.sig, data.keys[who]) ? '你改了內容，整筆的指紋跟著變，原來的簽名就對不上了。改回一模一樣才會過。' : '內容和鑰匙，只要有一樣和當初簽的時候不同，就對不上。';
    clearTimeout(timer); if (tell) timer = setTimeout(() => { q('live').textContent = `${q('say').textContent}。${q('why').textContent}`; }, 700);
  };
  let wait; text.readOnly = false; text.addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(() => run(true), 120); });
  w.querySelectorAll('[name="sx-key"]').forEach((r) => r.addEventListener('change', () => run(true)));
  pick.forEach((b) => b.addEventListener('click', () => { now = data.cases[+b.dataset.case]; text.value = now.text; run(true); }));
  run(false);
});

if (typeof document !== 'undefined') start();
