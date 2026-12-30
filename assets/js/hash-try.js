/* 第 2 站〈比特幣與密碼學〉裡，讀者可以自己算的兩種格子：
   data-hash-try="finger"（總覽、第一幕）：兩句話各算一串指紋，看 64 個字裡幾個不同、256 位裡幾位不同。
   data-hash-try="mine"（第三幕）：同一行字後面接一個數字，看指紋開頭有幾個 0；也可以從 0 一路往上試。
   指紋是 SHA-256、UTF-8 編碼，和頁面上印的例子同一種算法。瀏覽器內建的 crypto.subtle 只在 https 能用，還要等結果，
   所以自己寫一份馬上有答案的；tests/hash-try.test.mjs 拿 node:crypto 逐組對照，頁面上印的每一串也一起核對。
   例子和結果都先寫在 HTML，沒有 JavaScript 也讀得到。打進去的字只在這個瀏覽器裡算，不存、不傳。 */

const K = Uint32Array.from([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);
const START = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
const rot = (x, n) => (x >>> n) | (x << (32 - n));

/* 文字 → 64 個字的指紋（NIST FIPS 180-4） */
export function sha256(text) {
  const src = new TextEncoder().encode(text), len = src.length;
  const buf = new Uint8Array(((len + 72) >> 6) << 6), view = new DataView(buf.buffer); // 補到 64 個位元組的倍數
  buf.set(src); buf[len] = 0x80;
  view.setUint32(buf.length - 8, Math.floor(len / 0x20000000)); view.setUint32(buf.length - 4, len << 3); // 最後 8 格寫原文有幾位
  const h = Uint32Array.from(START), w = new Uint32Array(64);
  for (let at = 0; at < buf.length; at += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(at + i * 4);
    for (let i = 16; i < 64; i++) {
      const p = w[i - 15], q = w[i - 2];
      w[i] = w[i - 16] + w[i - 7] + ((rot(p, 7) ^ rot(p, 18) ^ (p >>> 3)) >>> 0) + ((rot(q, 17) ^ rot(q, 19) ^ (q >>> 10)) >>> 0);
    }
    let [a, b, c, d, e, f, g, k] = h;
    for (let i = 0; i < 64; i++) {
      const x = (k + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const y = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      k = g; g = f; f = e; e = (d + x) | 0; d = c; c = b; b = a; a = (x + y) | 0;
    }
    [a, b, c, d, e, f, g, k].forEach((v, i) => { h[i] += v; });
  }
  return [...h].map((v) => v.toString(16).padStart(8, '0')).join('');
}

/* 一個字（0–9、a–f）寫成 4 個 0 或 1 */
export const four = (c) => parseInt(c, 16).toString(2).padStart(4, '0');
/* 兩串指紋：第幾個字不同、幾個字不同、幾位不同 */
export function diff(a, b) {
  const at = [...a].flatMap((c, i) => (c === b[i] ? [] : [i]));
  return { at, chars: at.length, bits: at.reduce((n, i) => n + [...four(a[i])].filter((x, j) => x !== four(b[i])[j]).length, 0) };
}
/* 開頭連著幾個 0 */
export const zeros = (hash) => hash.match(/^0*/)[0].length;
/* 填進來的數字：全形、空格、千分位逗號都收，回傳要接上去的那幾個字；不是數字就回空的 */
export const digits = (s) => { const t = s.normalize('NFKC').replace(/[\s,]/g, ''); return /^\d{1,12}$/.test(t) ? t.replace(/^0+(?=\d)/, '') : ''; };
/* 從 0 往上試，試到開頭有 want 個 0 */
export function dig(line, want) { for (let n = 0; ; n++) { const hash = sha256(line + n); if (zeros(hash) >= want) return { n, tries: n + 1, hash }; } }

const start = () => {
  const el = (tag, cls, text) => { const x = document.createElement(tag); if (cls) x.className = cls; if (text !== undefined) x.textContent = text; return x; };
  /* 64 個字排成兩行，每行 32 個；mark(i) 為真的那幾個字標出來 */
  const paint = (box, hash, mark) => box.replaceChildren(...[0, 32].map((from) => {
    const row = el('span'); let run = '', on = mark(from);
    const push = () => { if (run) row.append(on ? el('mark', '', run) : run); run = ''; };
    for (let i = from; i < from + 32; i++) { if (mark(i) !== on) { push(); on = !on; } run += hash[i]; }
    push(); return row;
  }));
  const num = (n) => n.toLocaleString('en-US');

  const parts = {
    finger(w) {
      const q = (k) => w.querySelector(`[data-hx="${k}"]`), text = [...w.querySelectorAll('textarea')], out = [q('a'), q('b')], size = [q('na'), q('nb')], live = q('live'); let timer;
      const run = (tell) => {
        const h = text.map((t) => sha256(t.value)), d = diff(...h), at = new Set(d.at), say = d.chars ? '兩格的字不一樣，指紋就對不起來。' : '兩格的字一模一樣，指紋也一模一樣。';
        out.forEach((box, i) => { paint(box, h[i], (n) => at.has(n)); size[i].textContent = num([...text[i].value].length); });
        q('chars').textContent = d.chars; q('bits').textContent = d.bits; q('say').textContent = say;
        const first = q('first'), [x, y] = [h[0][0], h[1][0]]; // 只有第一幕有這一行：拿第一個字講「64 個字」和「256 位」
        if (first) first.textContent = x === y ? `兩串的第一個字剛好都是 ${x}，寫成 0 和 1 是 ${four(x)}，4 位都一樣。` : `兩串的第一個字：${x} 寫成 0 和 1 是 ${four(x)}，${y} 是 ${four(y)}，4 位裡 ${diff(x, y).bits} 位不同。`;
        clearTimeout(timer); if (tell) timer = setTimeout(() => { live.textContent = `${say}64 個字裡 ${d.chars} 個不同，256 位裡 ${d.bits} 位不同。`; }, 700); // 停下來才唸，不然每打一個字就唸一次
      };
      const second = { boat: (a) => a.replace('渡輪', '渡船'), space: (a) => `${a} `, half: (a) => `${a}.`, same: (a) => a, long: () => '攝影社社規：'.repeat(200) };
      text.forEach((t) => { t.readOnly = false; t.addEventListener('input', () => run(true)); });
      w.querySelectorAll('[data-do]').forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.do, [a, z] = text;
        if (k === 'reset' || (k === 'boat' && !a.value.includes('渡輪'))) a.value = a.defaultValue;
        z.value = k === 'reset' ? z.defaultValue : second[k](a.value); run(true);
      }));
      run(false);
    },

    mine(w) {
      const q = (k) => w.querySelector(`[data-hx="${k}"]`), line = w.dataset.line, input = w.querySelector('input'), out = q('hash'), say = q('say'), log = q('log'), seen = [];
      const one = () => {
        const n = digits(input.value); if (!n) { say.textContent = '這一格只收數字，例如 13。'; return; }
        const hash = sha256(line + n), z = zeros(hash); input.value = n; w.dataset.zeros = z; paint(out, hash, (i) => i < Math.max(z, 1));
        say.textContent = z ? `接上 ${n}：開頭有 ${z} 個 0，中了！你只算了這一次，就檢查完了。` : `接上 ${n}：開頭是 ${hash[0]}，不是 0，不行。換一個數字再試。`;
        if (!seen.includes(n)) seen.push(n);
        log.replaceChildren(...seen.slice(-5).map((s) => { const h = sha256(line + s), k = zeros(h), li = el('li', k ? 'is-hit' : ''); li.append(el('b', '', s), el('code', '', `${h.slice(0, 10)}…`), el('span', '', k ? `開頭 ${k} 個 0` : '不行')); return li; }));
        log.hidden = seen.length < 2;
      };
      input.readOnly = false; input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); one(); } });
      w.querySelector('[data-do="try"]').addEventListener('click', one);
      say.textContent = `先猜：接上 ${input.value}，指紋的開頭會是 0 嗎？`; out.replaceChildren(el('i', '', '按「算一次」，指紋會出現在這裡。')); // 還沒按之前，答案先收起來
      w.querySelectorAll('[data-dig]').forEach((b, i) => { q(`dig${b.dataset.dig}`).textContent = ['先猜：要試幾次才會中？', '多一個 0，會多試幾倍？', '再多一個呢？'][i] || ''; });
      w.querySelectorAll('[data-dig]').forEach((b) => b.addEventListener('click', () => {
        const want = +b.dataset.dig, from = performance.now(), r = dig(line, want), ms = performance.now() - from, avg = 16 ** want;
        q(`dig${want}`).replaceChildren(el('b', '', `試了 ${num(r.tries)} 次`), `，接上 ${r.n} 才中，花了${ms < 1 ? '不到 1 毫秒' : ` ${num(Math.round(ms))} 毫秒`}。平均要 ${num(avg)} 次，這次運氣${r.tries < avg ? '好一點' : '差一點'}。`, el('code', '', `${r.hash.slice(0, 16)}…`));
      }));
    },
  };
  document.querySelectorAll('[data-hash-try]').forEach((w) => { if (parts[w.dataset.hashTry]) parts[w.dataset.hashTry](w); });
};

if (typeof document !== 'undefined') start();
