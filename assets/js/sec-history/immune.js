/*
 * immune.js：這一頁的守衛
 *
 * 正本：開工時記下每一段文字的原文與 SHA-256 指紋。
 * 檢查：每 2 秒重算一次指紋，對不上就拿正本還原（結痂）。
 * 記住：被打過的類型改由 MutationObserver 當場發現，不等下一次檢查（抗體）。
 * 紀錄：打過哪幾種、讀到哪一條規則、各在哪一天，只存在讀者自己的瀏覽器（localStorage），不送到任何地方。
 *
 * 文章裡的攻擊都是讀者按了才開始；還原、計時、記住都是當場發生，沒有預錄。
 * 防「自體免疫」：看到翻譯工具就停手；同一段被外面連改太多次就讓步；列印前全部還原。
 */
const root = document.documentElement, post = document.querySelector('.post-content'), $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, now = () => performance.now(), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

/* ---------- SHA-256（同步版；結果和瀏覽器內建的 crypto.subtle 相同） ---------- */
const [K, H0] = (() => { const k = [], h = [], f = (x) => ((x - Math.floor(x)) * 4294967296) >>> 0; for (let n = 2; k.length < 64; n++) { let p = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) { p = false; break; } if (p) { if (h.length < 8) h.push(f(Math.sqrt(n))); k.push(f(Math.cbrt(n))); } } return [Uint32Array.from(k), h]; })();
const enc = new TextEncoder(), W = new Uint32Array(64);
export function sha256(str) {
  const b = enc.encode(str), len = b.length, n = ((len + 8) >> 6) + 1, m = new Uint8Array(n * 64), v = new DataView(m.buffer); m.set(b); m[len] = 0x80; v.setUint32(n * 64 - 8, Math.floor(len / 536870912)); v.setUint32(n * 64 - 4, len * 8);
  const h = Uint32Array.from(H0), r = (x, k) => (x >>> k) | (x << (32 - k));
  for (let o = 0; o < m.length; o += 64) {
    for (let i = 0; i < 16; i++) W[i] = v.getUint32(o + i * 4);
    for (let i = 16; i < 64; i++) { const x = W[i - 15], y = W[i - 2]; W[i] = W[i - 16] + (r(x, 7) ^ r(x, 18) ^ (x >>> 3)) + W[i - 7] + (r(y, 17) ^ r(y, 19) ^ (y >>> 10)); }
    let [A, B, C, D, E, F, G, I] = h;
    for (let i = 0; i < 64; i++) { const t = (I + (r(E, 6) ^ r(E, 11) ^ r(E, 25)) + ((E & F) ^ (~E & G)) + K[i] + W[i]) | 0, u = ((r(A, 2) ^ r(A, 13) ^ r(A, 22)) + ((A & B) ^ (A & C) ^ (B & C))) | 0; I = G; G = F; F = E; E = (D + t) | 0; D = C; C = B; B = A; A = (t + u) | 0; }
    h[0] += A; h[1] += B; h[2] += C; h[3] += D; h[4] += E; h[5] += F; h[6] += G; h[7] += I;
  }
  return [...h].map((x) => x.toString(16).padStart(8, '0')).join('');
}
const short = (h) => h.slice(0, 8) + '…';

/* ---------- 記憶 ---------- */
const KEY = 'sh-memory-v1', blank = () => ({ v: 1, kinds: {}, doses: {} }), day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
let mem = blank(), keep = true; try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) mem = Object.assign(blank(), o); } catch (e) { keep = false; }
const KINDS = ['fall', 'edit', 'gone', 'hide'];
/* 存的東西來自讀者自己的瀏覽器，還是只收認得的欄位與格式 */
{ const okDay = (x) => /^\d{4}-\d\d-\d\d$/.test(x), k2 = {}, d2 = {}; for (const k of KINDS) { const m = mem.kinds && mem.kinds[k]; if (m && okDay(m.last)) k2[k] = { n: Math.max(1, m.n | 0), first: okDay(m.first) ? m.first : m.last, last: m.last, ms: Number(m.ms) || 0 }; } for (let i = 1; i <= 8; i++) { const x = mem.doses && mem.doses[i]; if (okDay(x)) d2[i] = x; } mem = { v: 1, kinds: k2, doses: d2 }; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { keep = false; } }, zh = (d) => { const [, m, q] = d.split('-').map(Number); return `${m} 月 ${q} 日`; };
const NAME = { fall: '讓字掉下來', edit: '改數字', gone: '整段拿走', hide: '讓你看不到字' };
const seenBefore = Object.keys(mem.kinds).length > 0;
const learn = (kind, ms) => { const k = mem.kinds[kind] || (mem.kinds[kind] = { n: 0, first: day(), ms: Math.round(ms) }); k.n++; k.last = day(); save(); fire(); };
const subs = []; const fire = () => subs.forEach((f) => f());
const took = (ms) => (ms < 1 ? '不到 1 毫秒' : ms < 1000 ? `${ms < 10 ? ms.toFixed(1) : Math.round(ms)} 毫秒` : `${(ms / 1000).toFixed(2)} 秒`);

/* ---------- 看得見嗎？ ---------- */
const rgba = (c) => { const m = String(c).match(/[\d.]+/g); return m && /^rgb/.test(c) ? [+m[0], +m[1], +m[2], m[3] == null ? 1 : +m[3]] : null; };
function visible(n) {
  const c = getComputedStyle(n), r = n.getBoundingClientRect(); if (c.display === 'none' || c.visibility !== 'visible' || parseFloat(c.fontSize) < 7 || r.width < 3 || r.height < 3 || /inset\((?!0)|circle\(0|polygon\(0/.test(c.clipPath)) return false;
  let op = 1, bg = null, own = true; /* 透明度只看文章以內：網站進場時整篇會先淡入，那不是受傷 */ for (let x = n; x && x.nodeType === 1; x = x.parentElement) { const k = getComputedStyle(x); if (own) { op *= parseFloat(k.opacity); if (/matrix\(0, 0, 0, 0/.test(k.transform)) return false; } if (!bg) { const b = rgba(k.backgroundColor); if (b && b[3] > 0.6) bg = b; } if (x === post) own = false; if (bg && !own) break; } if (op < 0.2) return false;
  const f = rgba(c.webkitTextFillColor || c.color); if (f) { if (f[3] < 0.2) return false; const b = bg || [255, 255, 255]; if (Math.hypot(f[0] - b[0], f[1] - b[1], f[2] - b[2]) < 34) return false; } return true;
}

/* ---------- 守衛 ---------- */
const guard = { on: true, live: false, rounds: 0, list: [], map: new WeakMap(), quit: '', ms: 0, last: 0 }, logs = [];
const say = (html, tone = '') => { logs.unshift({ t: new Date(), html, tone }); logs.length = Math.min(logs.length, 40); fire(); };
const canon = (t) => t.replace(/\s+/g, ' ').trim();
function enrol(n) { const t = n.textContent, c = getComputedStyle(n), e = { el: n, html: n.innerHTML, text: t, hash: sha256(t), parent: n.parentNode, next: n.nextSibling, style: n.getAttribute('style'), cls: n.getAttribute('class'), look: { color: c.color, fontSize: c.fontSize, display: c.display }, hot: [] }; guard.list.push(e); guard.map.set(n, e); return e; }
const translating = () => /translated-|notranslate-off/.test(root.className) || !!post.querySelector('font, [class*="immersive-translate"], [class*="translated"]') || !!$('html > head > style[id*="immersive-translate"], #goog-gt-tt');
/* 這一段現在是什麼狀況：回傳傷的種類，沒事回傳空字串 */
function check(e, look) { if (!e.el.isConnected) return 'gone'; const t = e.el.textContent; e.seen = sha256(t); if (e.seen !== e.hash) return t.trim() ? 'edit' : 'fall'; if (look && !e.el.closest('details:not([open])') && !visible(e.el)) return 'hide'; return ''; }
function mend(e, kind) {
  const n = e.el; if (kind === 'gone') { if (e.next && e.next.parentNode === e.parent) e.parent.insertBefore(n, e.next); else e.parent.appendChild(n); }
  if (n.textContent !== e.text) n.innerHTML = e.html;
  if (kind === 'hide') { for (const [k, v] of [['style', e.style], ['class', e.cls]]) if (v == null) n.removeAttribute(k); else n.setAttribute(k, v); n.hidden = false; if (!visible(n)) for (const [k, v] of [['color', e.look.color], ['-webkit-text-fill-color', e.look.color], ['font-size', e.look.fontSize], ['display', e.look.display], ['visibility', 'visible'], ['opacity', '1'], ['transform', 'none'], ['clip-path', 'none'], ['background-color', '#fffdf8']]) n.style.setProperty(k, v, 'important'); }
}
/* 修一處傷。how：round＝定時檢查發現，door＝感應器當場發現 */
function heal(e, kind, how) {
  const t = now(), known = !!mem.kinds[kind]; e.hot = e.hot.filter((x) => t - x < 8000); e.hot.push(t); if (!e.by && e.hot.length > 6) { if (!e.yield) say('有人連續改同一段，守衛先讓步，免得一直打架。', 'r'); e.yield = true; return; }
  mend(e, kind); const ms = e.hitAt ? now() - e.hitAt : null, first = mem.kinds[kind] ? mem.kinds[kind].ms : null, by = e.by; e.hitAt = 0; e.by = ''; guard.fix = { e, kind, ms, how, first, known };
  learn(kind, ms == null ? 2000 : ms); if (e.after) e.after(guard.fix); else { const who = by ? '' : '有人從外面動了手：'; say(how === 'door' ? `${who}<b>${NAME[kind]}</b>。見過，當場擋下${ms == null ? '' : `，<b>${took(ms)}</b>`}${first && ms != null ? `（第一次花了 ${took(first)}）` : ''}` : `${who}<b>${NAME[kind]}</b>。第 ${guard.rounds} 次檢查時發現的${ms == null ? '' : `，壞了 <b>${took(ms)}</b>`}。${known ? '' : '記住了。'}`, how === 'door' ? 'g' : 'u'); pulse(e.el); }
}
const near = (n) => { const r = n.getBoundingClientRect(); return r.bottom > -innerHeight && r.top < innerHeight * 2; };
function round() {
  if (!guard.live || !guard.on || guard.quit || document.hidden) return; const t0 = now(), bad = []; guard.rounds++; guard.last = t0; if (translating()) { stand('翻譯工具正在改這一頁的字，守衛先停手，免得把翻譯改回來。'); return; }
  for (const e of guard.list) { if (e.skip || e.yield) continue; const k = check(e, mem.kinds.hide && (e.look1 || near(e.el))); if (k) bad.push([e, k]); } guard.ms = now() - t0;
  if (bad.filter(([e]) => !e.by).length >= 8) { stand('一次有好幾段一起變，比較像是工具在改版面，不像攻擊。守衛先停手。'); return; }
  bad.forEach(([e, k]) => heal(e, k, 'round')); rounds.splice(0).forEach((f) => f()); fire();
}
const rounds = [], nextRound = () => new Promise((r) => rounds.push(r)), soon = () => Promise.race([nextRound(), wait(3200)]); /* 守衛要是停手了，也不會一直等下去 */
const again = () => { clearInterval(guard.timer); round(); guard.timer = setInterval(round, 2000); }, stand = (why) => { guard.quit = why; say(why, 'r'); eye.disconnect(); };
/* 感應器：只認「已經被打過的類型」 */
const eye = new MutationObserver((rs) => {
  if (!guard.on || guard.quit) return; const hit = new Set(); for (const r of rs) { for (const n of r.removedNodes) if (guard.map.has(n)) hit.add(guard.map.get(n)); for (let n = r.target; n && n !== post.parentNode; n = n.parentNode) if (guard.map.has(n)) { hit.add(guard.map.get(n)); break; } if (r.type === 'attributes' && mem.kinds.hide) for (const e of guard.list) if (r.target !== e.el && r.target.contains(e.el) && near(e.el)) hit.add(e); }
  if (hit.size >= 8 || (hit.size && translating())) return; for (const e of hit) { if (e.skip || e.yield) continue; const k = check(e, mem.kinds.hide); if (k && mem.kinds[k]) heal(e, k, 'door'); }
});
function duty() { if (guard.live) return; guard.live = true; $$('p, h2, h3, li, td', post).forEach((n) => { if (n.closest('.fx, .sh-mail, .sh-lab, .article-toc, .sh-mon, .sh-card, .sh-tl, .sh-hats, .sh-groups, .sh-gl, .sh-demo, .sh-resume, .uv-act') || n.querySelector('p, li, h2, h3, td') || !n.textContent.trim() || guard.map.has(n)) return; enrol(n); }); eye.observe(post, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'class', 'hidden'] }); guard.timer = setInterval(round, 2000); fire(); }
const pulse = (n) => { if (calm) return; n.classList.remove('sh-knit'); void n.offsetWidth; const e = guard.map.get(n); n.classList.add('sh-knit'); setTimeout(() => { n.classList.remove('sh-knit'); if (e && e.cls == null && !n.getAttribute('class')) n.removeAttribute('class'); }, 900); };

/* ---------- 掉字：每個字真的從它原本的位置掉下去，在底下堆成一堆 ---------- */
class Rain {
  constructor(p, seed = 1) {
    this.p = p; const w = p.closest('.sh-letter, .sh-lab-skin'), R = w.getBoundingClientRect(), Q = p.getBoundingClientRect(), cs = getComputedStyle(p), pad = parseFloat(cs.paddingBottom) || 0; this.w = Math.ceil(R.width); this.h = Math.ceil(Q.bottom - R.top) + 1; this.floor = Q.bottom - R.top - 5; this.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; this.col = cs.color; this.fs = parseFloat(cs.fontSize); this.pad = pad; this.g = [];
    const tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), r = document.createRange(); let n, i = 0, f = this.font; const rnd = (k) => { const x = Math.sin(k * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); };
    while ((n = tw.nextNode())) { const fc = getComputedStyle(n.parentElement); f = `${fc.fontWeight} ${fc.fontSize} ${fc.fontFamily}`; for (let k = 0; k < n.data.length; k++) { const ch = n.data[k]; if (/\s/.test(ch)) continue; r.setStart(n, k); r.setEnd(n, k + 1); const q = r.getClientRects()[0]; if (!q || !q.width) continue; this.g.push({ ch, x: q.left - R.left + q.width / 2, y: q.top - R.top + q.height / 2, w: q.width, a: rnd(++i), b: rnd(i + 500), c: rnd(i + 900), f }); } }
    const dpr = Math.min(2, devicePixelRatio || 1), c = (this.cv = el('canvas', 'sh-rain')); c.width = this.w * dpr; c.height = this.h * dpr; c.style.cssText = `left:0;top:0;width:${this.w}px;height:${this.h}px`; c.setAttribute('aria-hidden', 'true'); this.c = c.getContext('2d'); this.c.scale(dpr, dpr); w.appendChild(c); this.pile = new Float32Array(Math.ceil(this.w / 9) + 1); this.t = 0; this.draw();
  }
  /* 每個字什麼時候鬆掉。slow：先掉一個，再一個，然後整段 */
  plan(slow) { const n = this.g.length, L = this.g.slice().sort((a, b) => a.a - b.a); if (slow) { const line = this.g.filter((q) => Math.abs(q.y - this.g[0].y) < 6), one = line[Math.floor(line.length * 0.42)] || L[0], two = line[Math.floor(line.length * 0.66)] || L[1]; const rest = L.filter((q) => q !== one && q !== two); one.t0 = 0; if (two) two.t0 = 1; rest.forEach((q, i) => (q.t0 = 1.7 + 2.5 * Math.pow(i / n, 0.6))); this.len = 5.2; } else { L.forEach((q, i) => (q.t0 = 0.55 * (i / n))); this.len = 1.6; } this.g.forEach((q) => { q.vy = 0; q.vx = (q.b - 0.5) * 34; q.r = 0; q.vr = (q.c - 0.5) * 7; q.px = q.x; q.py = q.y; q.rest = false; }); }
  fall() { return this.run((dt) => { let live = false; for (const q of this.g) { if (q.rest) continue; live = true; if (this.t < q.t0) continue; q.vy += 1500 * dt; q.py += q.vy * dt; q.px = Math.max(8, Math.min(this.w - 8, q.px + q.vx * dt)); q.r += q.vr * dt; const i = Math.max(0, Math.min(this.pile.length - 1, Math.round(q.px / 9))), lim = this.floor - this.pile[i] - this.fs * 0.3; if (q.py >= lim) { q.py = lim; q.rest = true; for (let k = -1; k <= 1; k++) if (this.pile[i + k] != null) this.pile[i + k] += this.fs * (k ? 0.13 : 0.3); } } return live; }); }
  /* 從地上爬回原位 */
  rise(sec = 0.8, fade) { this.g.forEach((q) => { q.sx = q.px; q.sy = q.py; q.sr = q.r % (Math.PI * 2); }); this.t = 0; return this.run(() => { for (const q of this.g) { const k = Math.max(0, Math.min(1, (this.t - q.a * sec * 0.35) / (sec * 0.65))), e = 1 - (1 - k) ** 3; q.px = q.sx + (q.x - q.sx) * e; q.py = q.sy + (q.y - q.sy) * e; q.r = q.sr * (1 - e); } if (fade) this.cv.style.opacity = 1 - this.t / sec; return this.t < sec; }); }
  run(f) { const id = (this.turn = (this.turn || 0) + 1); return new Promise((done) => { let l = now(); const s = (t) => { if (this.dead || id !== this.turn) return done(); const dt = Math.min(0.034, (t - l) / 1000); l = t; this.t += dt; const on = f(dt); this.draw(); if (on) requestAnimationFrame(s); else done(); }; requestAnimationFrame(s); }); }
  draw() { const c = this.c; c.clearRect(0, 0, this.w, this.h); c.fillStyle = this.col; c.textAlign = 'center'; c.textBaseline = 'middle'; for (const q of this.g) { c.save(); c.font = q.f; c.translate(q.px == null ? q.x : q.px, (q.py == null ? q.y : q.py) + 0.5); c.rotate(q.r || 0); c.fillText(q.ch, 0, 0); c.restore(); } }
  end() { this.dead = true; this.cv.remove(); }
}

/* ---------- 心電圖 ---------- */
const beats = []; let beatOn = false;
function ecg(cv) { const o = { cv, mode: 'ok', vis: false, x: 0 }; const d = Math.min(2, devicePixelRatio || 1); cv.width = 86 * d; cv.height = 34 * d; o.g = cv.getContext('2d'); o.g.scale(d, d); beats.push(o); new IntersectionObserver((s) => { o.vis = s[0].isIntersecting; if (o.vis) beat(); }).observe(cv); trace(o, 0.6); return o; }
function trace(o, t) { const g = o.g, C = { ok: '#5b8cff', hurt: '#ff5a4e', gold: '#ffc43d' }[o.mode]; g.clearRect(0, 0, 86, 34); g.lineWidth = 2; g.lineJoin = 'round'; const y = (u) => { if (o.mode === 'hurt') return 20 + Math.sin(u * 31) * 1.4 + Math.sin(u * 13) * 1.2; const p = ((u % 1) + 1) % 1, z = o.mode === 'gold' ? 1.15 : 1; return 20 - z * (p < 0.08 ? 2.5 * Math.sin((p / 0.08) * Math.PI) : p > 0.14 && p < 0.18 ? -3 : p >= 0.18 && p < 0.23 ? 15 * (1 - Math.abs(p - 0.205) / 0.025) : p >= 0.23 && p < 0.28 ? -5 * (1 - Math.abs(p - 0.255) / 0.025) : p > 0.38 && p < 0.54 ? 3.6 * Math.sin(((p - 0.38) / 0.16) * Math.PI) : 0); }; const head = calm ? 86 : (t * 46) % 100; for (let s = 0; s < 2; s++) { g.beginPath(); g.strokeStyle = C; g.globalAlpha = s ? 0.28 : 1; const a = s ? head + 12 : 0, b = s ? 86 : head; for (let x = a; x <= b; x += 1) { const u = (x + Math.floor((t * 46) / 100) * 100 - (s ? 100 : 0)) / 44; x === a ? g.moveTo(x, y(u)) : g.lineTo(x, y(u)); } g.stroke(); } g.globalAlpha = 1; if (!calm && head < 86) { g.beginPath(); g.fillStyle = '#fff'; const u = (head + Math.floor((t * 46) / 100) * 100) / 44; g.arc(head, y(u), 2.2, 0, 7); g.fill(); } }
function beat() { if (beatOn || calm) return; beatOn = true; const f = (t) => { const L = beats.filter((o) => o.vis); if (!L.length || document.hidden) { beatOn = false; return; } L.forEach((o) => trace(o, t / 1000)); setTimeout(() => requestAnimationFrame(f), 24); }; requestAnimationFrame(f); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) beat(); });

/* ---------- 那封信：按了才動，讀完再按下一步 ---------- */
const letters = {}, secs = (s) => (s < 60 ? `${s} 秒` : `${Math.floor(s / 60)} 分 ${s % 60} 秒`);
class Letter {
  constructor(box) {
    this.box = box; this.card = $('.sh-letter', box); this.p = $('.sh-prey', box); this.html = this.p.innerHTML; this.text = this.p.textContent; this.hash = sha256(this.text); this.say = $('[data-say]', box);
    const row = $('[data-go-row]', box); this.go = el('button', 'sh-btn'); this.alt = el('button', 'sh-btn is-quiet', '從頭再看'); this.alt.hidden = true; for (const b of [this.go, this.alt]) { b.type = 'button'; row.appendChild(b); } this.go.addEventListener('click', () => this.press(this.fn)); this.alt.addEventListener('click', () => this.press(this.fn2));
  }
  /* 主按鈕從頭到尾是同一顆，動作進行中只是先停用，鍵盤的焦點才不會跑掉 */
  press(f) { if (this.waiting) { const w = this.waiting; this.waiting = null; w(); return; } if (this.busy || !f) return; this.busy = true; Promise.resolve().then(f).catch((e) => { console.error(e); this.fix(); }).then(() => { this.busy = false; }); }
  paint(label, cls, off) { this.go.textContent = label; this.go.className = 'sh-btn ' + (cls || ''); off ? this.go.setAttribute('aria-disabled', 'true') : this.go.removeAttribute('aria-disabled'); this.alt.hidden = true; }
  next(label, cls, fn, label2, fn2) { this.paint(label, cls); this.fn = fn; this.fn2 = fn2; if (label2) { this.alt.textContent = label2; this.alt.hidden = false; } }
  hold(label) { this.paint(label, '', true); }
  ask(label, cls) { this.paint(label, cls); return new Promise((r) => (this.waiting = r)); }
  tell(title, text) { this.say.innerHTML = `<b>${title}</b>${text || ''}`; }
  state(s) { this.card.dataset.state = s; }
  post(s) { this.card.dataset.guard = s; } /* 守衛站在哪裡：空白＝沒有守衛、on＝定時檢查、door＝守在門口 */
  fix() { if (this.rain) { this.rain.end(); this.rain = null; } delete this.p.textContent; if (this.p.textContent !== this.text) this.p.innerHTML = this.html; this.p.removeAttribute('style'); if (this.sr) { this.sr.remove(); this.sr = null; } this.card.classList.remove('is-blank'); }
  /* 紅色的一擊飛過來；stop＝在門口被彈開 */
  async bolt(stop) { if (calm) return; const b = el('i', 'sh-bolt' + (stop ? ' is-stop' : '')); b.setAttribute('aria-hidden', 'true'); this.card.appendChild(b); setTimeout(() => b.remove(), 1100); await wait(430); }
  /* 真的把字清空；畫面上掉的那些字是畫出來的，讀屏軟體另外留一份原文 */
  hit(slow) { const h = this.p.offsetHeight; this.p.style.minHeight = h + 'px'; this.sr = el('span', 'sh-sr'); this.sr.textContent = `（示範中，畫面上的字掉下來了。這一段的原文是：${this.text}）`; this.rain = calm ? null : new Rain(this.p, slow ? 1 : 2); if (this.rain) this.rain.plan(slow); const t = now(); this.p.textContent = ''; this.p.after(this.sr); if (this.rain) this.rain.fall(); return t; }
  shake(gold) { const c = this.card.classList; c.remove('is-shake', 'is-glint'); void this.card.offsetWidth; c.add('is-shake'); if (gold) c.add('is-glint'); setTimeout(() => c.remove('is-shake', 'is-glint'), 1000); }
}
/* 開頭：同一封信打三次 */
class Demo extends Letter {
  constructor(box) { super(box); box.classList.add('is-live'); this.first(); if (mem.kinds.fall) this.welcome(); }
  cell(k) { return $(`[data-k="${k}"]`, this.box); }
  at(k) { for (const i of [1, 2, 3]) this.cell(i).classList.toggle('is-on', i === k); }
  mark(k, t, done) { $('output', this.cell(k)).textContent = t; this.cell(k).classList.toggle('is-done', !!done); }
  count(k, t) { const f = () => this.mark(k, secs(Math.floor((now() - t) / 1000))); f(); return setInterval(f, 200); }
  welcome() { const d = zh(mem.kinds.fall.last); this.at(3); this.post('door'); this.tell('歡迎回來，守衛還記得你。', `你上次打這封信是 ${d}，用的是「把字清空」那一招。再打一次，看它還認不認得。`); this.next('再打一次', 'is-red', () => this.three(d), '讓它忘掉，從第一次看', () => { delete mem.kinds.fall; save(); this.first(); }); }
  first() { this.fix(); this.state(''); this.post(''); this.at(1); for (const k of [1, 2, 3]) this.mark(k, '還沒打'); this.tell('第一次：沒有人守。', '按下去，這封信就會被打壞。先看看沒有人幫忙的時候，會怎樣。'); this.next('攻擊這封信', 'is-red', () => this.one()); }
  async one() {
    this.hold('攻擊中……'); await this.bolt(); const t = (this.t0 = this.hit(true)); this.box.dataset.hurt = '1'; this.state('hurt'); this.tell('字一個一個鬆掉了。'); const iv = this.count(1, t); if (this.rain) await wait(2300);
    this.tell('信壞掉了。沒有人會來修，除了你。', '想等多久都可以，上面的秒數會一直跑。'); await this.ask('我來修', 'is-blue'); clearInterval(iv); const s = Math.max(1, Math.round((now() - t) / 1000)); this.mark(1, secs(s), true); this.hold('修理中……'); if (this.rain) await this.rain.rise(0.95); this.fix(); delete this.box.dataset.hurt; this.state('');
    this.tell(`這次壞了 ${secs(s)}，是你修好的。`, '今天大多數的軟體就是這樣：壞了，等人發現，再等人來修。修好以後，它什麼都沒記住，同一招再來還是會掉。'); this.next('下一次：派一個守衛', 'is-gold', () => this.second()); fire();
  }
  second() { this.at(2); this.post('on'); this.tell('第二次：派一個守衛。', '守衛是我寫的一支小程式。它手上有一份正本，每兩秒比對一次，看到不一樣就換回去。這次你什麼都不用做。'); this.next('再攻擊一次', 'is-red', () => this.two()); }
  async two() {
    duty(); this.hold('攻擊中……'); await this.bolt(); again(); const t = this.hit(false); this.state('hurt'); this.hold('等守衛檢查……'); this.tell('字又掉了。', '守衛還沒檢查到這裡，等它一下。'); const iv = this.count(2, t); await soon(); clearInterval(iv); if (sha256(this.p.textContent) !== this.hash) this.p.innerHTML = this.html; const ms = now() - t; this.sr.remove(); this.sr = null; this.state('scab'); this.mark(2, took(ms), true);
    if (this.rain) { this.p.style.opacity = '0'; this.p.style.transition = 'opacity .45s ease'; requestAnimationFrame(() => (this.p.style.opacity = '1')); await this.rain.rise(0.55, true); } this.fix(); learn('fall', ms);
    this.tell(`壞了 ${took(ms)}，守衛自己換回來的。`, '像傷口結痂。可是字還是先掉了一地，而且它要是什麼都沒記住，同一招再來，還是會再掉一次。'); this.next('下一次：讓守衛記住', 'is-gold', () => this.third());
  }
  third() { this.at(3); this.post('door'); this.state(''); this.tell('第三次：守衛記住了這一招。', '被打過以後，它在門口多放了一道檢查，專門認「把字清空」這個動作。'); this.next('再攻擊一次', 'is-red', () => this.three()); }
  /* 在這封信的門口放攔截，清空的指令進不來 */
  async three(since) {
    duty(); this.hold('攻擊中……'); const p = this.p, proto = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent'); let stop = 0, ms = 0; Object.defineProperty(p, 'textContent', { configurable: true, get() { return proto.get.call(p); }, set(v) { const t = now(); if (String(v).trim() === '') { stop++; ms = now() - t; return; } proto.set.call(p, v); } });
    await this.bolt(true); p.textContent = ''; const ok = stop > 0 && sha256(p.textContent) === this.hash; delete p.textContent; if (!ok) this.fix(); this.shake(true); this.state('gold'); learn('fall', ms); this.mark(3, '0 秒', true);
    this.tell('一個字都沒掉。', `${since ? `它從 ${since} 記到今天。` : ''}守衛還是同一個，信也還是同一封，只多了一樣：它認得這一招了。`); this.next('從第一次再看一遍', '', () => this.first());
  }
}
/* 規則五：字都在，只是看不到。指紋對得上，守衛說沒事 */
class Hide extends Letter {
  constructor(box) { super(box); box.classList.add('is-live'); this.post('on'); if (mem.kinds.hide) { const d = zh(mem.kinds.hide.last); this.post('door'); this.tell('這一招，守衛還記得。', `你上次教它是 ${d}。再打一次，看它還認不認得。`); this.next('再打一次', 'is-red', () => this.more(), '讓它忘掉，從頭看', () => this.first()); } else this.first(); }
  first() { this.fix(); this.state(''); this.post('on'); if (this.e) this.e.skip = true; if (mem.kinds.hide) { delete mem.kinds.hide; save(); fire(); } this.tell('先猜猜看：這一招，守衛會發現嗎？', '字一個都不改，只讓你看不到。'); this.next('用這一招打它', 'is-red', () => this.run()); }
  async run() {
    duty(); this.hold('攻擊中……'); await this.bolt(); const p = this.p; p.style.transition = 'color .5s ease'; p.style.color = 'transparent'; const t = now(); this.hold('等守衛檢查……'); this.tell('字不見了。', '等守衛檢查一次，看它怎麼說。'); again(); await soon(); const same = sha256(p.textContent) === this.hash; this.card.classList.add('is-blank');
    this.tell('守衛回報：一切正常。', `它拿正本來比，${same ? '每個字都對得上' : '對不上'}。（虛線框裡的字其實還在：用滑鼠反白就看得到，手機長按也選得到。）`); await this.ask('可是我看不到字！', 'is-blue'); this.card.classList.remove('is-blank'); const s = Math.max(1, Math.round((now() - t) / 1000)); p.removeAttribute('style'); learn('hide', now() - t); this.state('gold'); this.post('door');
    this.tell('它學會了：你看不到字，就算受傷。', `這次是靠你發現的，花了 ${secs(s)}。再拿三種手法打它，每一種都會讓你看不到字。`); this.next('再打三次', 'is-red', () => this.more());
  }
  async more() {
    duty(); this.hold('攻擊中……'); const p = this.p, c = getComputedStyle(p), paper = getComputedStyle(this.card).backgroundColor, out = []; let got = 0; const e = this.e || (this.e = { el: p, html: this.html, text: this.text, hash: this.hash, parent: this.card, next: p.nextSibling, style: null, cls: p.getAttribute('class'), look: { color: c.color, fontSize: c.fontSize, display: 'block' }, hot: [] }); if (!guard.map.has(p)) { guard.list.push(e); guard.map.set(p, e); } e.skip = false; e.yield = false; if (!mem.kinds.hide) learn('hide', 2000);
    for (const [n, k, v] of [['變透明', 'opacity', '0'], ['縮到零', 'fontSize', '0px'], ['字和紙同一個顏色', 'color', paper]]) { await this.bolt(true); const a = now(); let b = 0; e.after = () => { b = now() - a; }; e.by = 'ward'; e.hitAt = a; e.hot = []; p.style[k] = v; await wait(40); if (!b) p.removeAttribute('style'); if (b) got++; out.push(`${n}，${b ? took(b) : '沒抓到'}`); this.shake(true); await wait(620); }
    e.after = null; e.by = ''; e.hitAt = 0; e.skip = true; if (p.getAttribute('style') === '') p.removeAttribute('style'); this.state('gold');
    this.tell(got === 3 ? '三種都擋下來了。' : `三種擋下 ${got} 種。`, `${out.join('；')}。${got === 3 ? '第一種和剛才一樣，後兩種它沒見過。它記住的是一整類，不是某一招。' : '沒抓到的，要再教它一次。'}`); this.next('從頭再看一次', '', () => this.first());
  }
}
function forget() { mem.kinds = {}; save(); say('忘光了。以前打過的，現在又是第一次。', 'r'); fire(); }

/* ---------- 規則卡：讀到哪一條，就記下那一條 ---------- */
function rules() { const io = new IntersectionObserver((s) => s.forEach((x) => { if (!x.isIntersecting) return; io.unobserve(x.target); x.target.classList.add('is-in'); const n = +x.target.dataset.rule; if (!mem.doses[n]) { mem.doses[n] = day(); save(); } fire(); }), { threshold: 0.6 }); $$('.sh-rule', post).forEach((n) => io.observe(n)); }

/* ---------- 試驗台 ---------- */
function lab(box) {
  const p = $('[data-lab-p]', box), skin = $('.sh-lab-skin', box), q = (k) => $(`[data-lab="${k}"]`, box), logEl = q('log'), pulseE = ecg(q('ecg')); let e, bribed = false, lie = false; const orig = { html: p.innerHTML, text: p.textContent }; p.removeAttribute('data-wait');
  const inView = new IntersectionObserver((s) => { if (s[0].isIntersecting) { inView.disconnect(); duty(); join(); } }, { rootMargin: '300px' }); inView.observe(box);
  function join() { if (e) return; e = enrol(p); e.look1 = true; paint(); }
  const strike = (kind, fn) => { duty(); join(); if (e.rain) { e.rain.end(); e.rain = null; } e.by = 'lab'; e.yield = false; e.hot = []; e.hitAt = now(); e.after = (f) => done(f); fn(); if (guard.on && !mem.kinds[kind] && kind !== 'hide') say(`<b class="r">${NAME[kind]}。</b>第一次見到，等下一次檢查。`, 'r'); if (!guard.on) say(`<b class="r">${NAME[kind]}。</b>守衛下班了，沒有人會來修。`, 'r'); paint(); };
  const done = (f) => { e.after = null; if (e.rain) { const r = e.rain; e.rain = null; r.rise(0.5, true).then(() => r.end()); } p.style.minHeight = ''; if (!p.getAttribute('style')) p.removeAttribute('style'); if (f.kind === 'gone') paint(); if (lie) { say('發現一段和正本不一樣，已經修好。指紋相符，<b>一切正常。</b>', 'u'); lie = 'told'; } else if (f.how === 'door') say(`<b>${NAME[f.kind]}。</b>見過，這次改完 <b>${took(f.ms)}</b>就放回去。${f.first > 5 ? `第一次花了 ${took(f.first)}。` : ''}`, 'g'); else say(`<b>${NAME[f.kind]}。</b>第 ${guard.rounds} 次檢查時發現的，壞了 <b>${took(f.ms)}</b>。${f.known ? '' : '記住了。'}`, 'u'); if (!f.known) best[f.kind] = null; else if (f.how === 'door' && lie !== 'told') best[f.kind] = f.ms; const c = skin.classList; c.remove('is-glint'); void skin.offsetWidth; if (!calm) c.add('is-glint'); setTimeout(() => c.remove('is-glint'), 950); paint(); };
  let lastLog = ''; const best = {}; const swap = (a, b) => { const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.data.includes(a)) { n.data = n.data.replace(a, b); return true; } return false; };
  const act = {
    edit: () => strike('edit', () => { if (!swap('1834', '1934')) swap('1934', '2034'); }),
    fall: () => strike('fall', () => { if (!calm && !mem.kinds.fall) { p.style.minHeight = p.offsetHeight + 'px'; e.rain = new Rain(p, guard.rounds + 3); e.rain.plan(false); e.rain.fall(); } p.textContent = ''; }),
    gone: () => strike('gone', () => { skin.style.minHeight = skin.offsetHeight + 'px'; p.remove(); }),
    hide: () => strike('hide', () => { p.style.color = 'transparent'; if (!mem.kinds.hide && guard.on) { say('指紋相符，守衛說沒事。<b>可是你看不到字。</b>這一類它還沒學過，按「我看不到字」教它。', 'r'); } }),
    doctor: () => { if (!e || visible(p)) { say('這一段看得到，沒事。', 'u'); return; } const ms = now() - (e.hitAt || now()); mend(e, 'hide'); p.removeAttribute('style'); e.hitAt = 0; e.by = ''; e.after = null; learn('hide', ms); say(`你把字找回來了，也教會守衛：<b>看不到字也算受傷。</b>花了 ${took(ms)}。`, 'g'); paint(); },
    bribe: () => { duty(); join(); if (bribed) return; if (p.textContent !== orig.text) { mend(e, 'edit'); } bribed = true; lie = true; e.html = orig.html.replace('1834', '1934'); e.text = orig.text.replace('1834', '1934'); e.hash = sha256(e.text); e.by = 'lab'; e.hitAt = now(); e.after = (f) => done(f); say('<b class="r">守衛手上的正本被換掉了。</b>守衛自己不知道。', 'r'); if (mem.kinds.edit && guard.on && !guard.quit) setTimeout(() => { if (check(e) === 'edit') heal(e, 'edit', 'door'); }, 700); paint(); },
    second: async () => { duty(); join(); say('跟網站重新要一份正本來比對……'); try { const r = await fetch(location.pathname, { cache: 'no-store' }); if (!r.ok) throw new Error(r.status); const d = new DOMParser().parseFromString(await r.text(), 'text/html'), n = $('[data-lab-p]', d); if (!n) throw new Error('缺這一段'); const bad = canon(n.textContent) !== canon(e.text); if (bad) { bribed = false; lie = false; e.html = n.innerHTML; e.text = n.textContent; e.hash = sha256(e.text); p.innerHTML = e.html; e.hitAt = 0; e.by = ''; e.after = null; say('<b>抓到了。</b>第二份正本寫 1834 年，守衛手上那份寫 1934 年。壞的是守衛的正本，已經換回來。', 'g'); } else say('兩份正本一模一樣，守衛沒有被動手腳。', 'u'); } catch (x) { say('拿不到第二份正本（可能離線）。這時候沒有人能證明守衛說的是真的。', 'r'); } paint(); },
    guard: () => { duty(); join(); guard.on = !guard.on; if (guard.on) guard.quit = ''; say(guard.on ? '守衛上班了，下一次檢查就會開始修。' : '守衛下班了。現在打它，不會有人來修。', guard.on ? 'u' : 'r'); paint(); },
    forget: () => { for (const k in best) delete best[k]; forget(); paint(); }
  };
  $$('[data-act]', box).forEach((b) => b.addEventListener('click', () => act[b.dataset.act]()));
  const LOG = (ms) => Math.max(2, Math.min(100, (Math.log10(Math.max(ms, 0.05)) + 1.31) / 4.7 * 100));
  function paint() {
    const t = p.isConnected ? p.textContent : '', h = sha256(t), ok = e ? h === e.hash : true, hid = p.isConnected && t && !visible(p), hurt = !p.isConnected || !ok || hid || (e && canon(t) !== canon(orig.text)); q('master').textContent = short(e ? e.hash : h); q('now').textContent = p.isConnected ? short(h) : '找不到這一段'; q('now').className = ok && p.isConnected ? 'u' : 'r'; const m = hurt ? 'hurt' : Object.keys(mem.kinds).length ? 'gold' : 'ok'; if (pulseE.mode !== m) { pulseE.mode = m; trace(pulseE, 0.6); } skin.dataset.state = hurt ? 'hurt' : '';
    q('state').innerHTML = guard.quit ? '守衛停手中' : !guard.on ? '<b class="r">守衛下班</b>' : `守衛檢查了 <b>${guard.rounds}</b> 次`; q('verdict').innerHTML = !guard.live ? '等你靠近，守衛就上班' : guard.quit || !guard.on ? '沒有人在看' : ok && p.isConnected ? '守衛說：<b>一切正常</b>' : '守衛還沒檢查到'; $('[data-act="guard"]', box).textContent = guard.on ? '讓守衛下班' : '叫守衛上班'; $('[data-act="guard"]', box).classList.toggle('is-blue', !guard.on); $('[data-act="bribe"]', box).disabled = bribed; $('[data-act="second"]', box).classList.toggle('is-gold', !!bribed); $('[data-act="doctor"]', box).hidden = !hid;
    KINDS.forEach((k) => { const r = $(`[data-kind="${k}"]`, box), a = mem.kinds[k], [x, y] = $$('i', r), [u, v] = $$('em', r); if (!y || !v) return; x.style.width = a ? LOG(a.ms) + '%' : '0'; u.textContent = a ? took(a.ms) : '還沒打過'; y.style.width = a && best[k] != null ? LOG(best[k]) + '%' : '0'; v.textContent = !a ? '' : best[k] != null ? took(best[k]) : '再打一次看看'; r.classList.toggle('is-known', !!a); });
    const L = logs.slice(0, 6).map((l) => `<li class="${l.tone}"><time>${String(l.t.getHours()).padStart(2, '0')}:${String(l.t.getMinutes()).padStart(2, '0')}:${String(l.t.getSeconds()).padStart(2, '0')}</time><span>${l.html}</span></li>`).join('') || '<li><span>還沒有人動手。挑一顆紅色按鈕試試看。</span></li>'; if (L !== lastLog) logEl.innerHTML = lastLog = L; /* 沒有新消息就不重畫，讀屏軟體才不會一直念 */
  }
  subs.push(paint); paint();
}

/* ---------- 規則紀錄卡 ---------- */
function card(box) { const paint = () => { $$('[data-stamp]', box).forEach((n) => { const d = mem.doses[n.dataset.stamp]; n.innerHTML = d ? `<b>讀過了</b>${d.slice(5).replace('-', '/')}` : '<span>還沒讀到</span>'; n.classList.toggle('is-in', !!d); }); const k = Object.keys(mem.kinds), n = $('[data-mem]', box), w = letters.fall; n.innerHTML = k.length ? `這一頁現在記得 <b>${k.length}</b> 種攻擊：${k.map((x) => NAME[x]).join('、')}。${keep ? (mem.kinds.fall ? '明天你再打開，開頭那封信還認得那一招。' : '明天你再打開，它還會記得。') : '不過你的瀏覽器不讓它存東西，關掉就忘了。'}` : '你還沒打過這一頁，守衛一招都還沒學會。'; const q = $('.sh-card-ask', box); if (q) q.textContent = k.length && keep ? '它明天還會記得。你呢？' : k.length ? '關掉這一頁，它就忘了。你呢？' : '它今天什麼都還沒學到。你學到的，已經比它多了。'; const g = $('[data-ground]', box); if (g) { const s = w && w.box.dataset.hurt ? Math.round((now() - w.t0) / 1000) : 0; g.hidden = !s; if (s) g.innerHTML = `對了，開頭那封信沒有守衛，字到現在還躺在地上，已經 ${s < 60 ? `${s} 秒` : `${Math.floor(s / 60)} 分鐘`}。<a href="#demo">回去修好它</a>`; } }; subs.push(paint); paint(); setInterval(() => { if (letters.fall && letters.fall.box.dataset.hurt) paint(); }, 5000); const b = $('[data-forget]', box); if (b) b.addEventListener('click', () => { mem = blank(); try { localStorage.removeItem(KEY); } catch (e) { /* 瀏覽器不讓存，本來就沒有東西 */ } say('讀到哪裡和學會的招，都清掉了。', 'r'); fire(); }); }

/* ---------- 接著讀：上次讀到哪一條規則，就從下一條開始 ---------- */
function resume(box) { const z = '一二三四五六七八', n = Math.max(0, ...Object.keys(mem.doses).map(Number)); if (!n) return; box.innerHTML = n < 8 ? `上次讀到規則${z[n - 1]}。<a href="#rule-${n + 1}">從規則${z[n]}接著讀</a>` : '八條規則上次都讀完了。<a href="#hats">從〈駭客分三種帽子〉接著讀</a>'; box.hidden = false; subs.push(() => { if (!Object.keys(mem.doses).length) box.hidden = true; }); }

/* ---------- 開工 ---------- */
if (post) {
  root.classList.add('sh-on'); { const b = $('[data-resume]', post); if (b) resume(b); } rules(); const start = () => { for (const b of $$('[data-demo]', post)) letters[b.dataset.demo || 'fall'] = b.dataset.demo === 'hide' ? new Hide(b) : new Demo(b); const L = $('.sh-lab', post), R = $('.sh-card', post); if (L) lab(L); if (R) card(R); if (seenBefore) duty(); }; const f = document.fonts && document.fonts.ready; (f ? Promise.race([f, wait(2500)]) : Promise.resolve()).then(start);
  addEventListener('beforeprint', () => { Object.values(letters).forEach((w) => w.fix()); guard.list.forEach((e) => { const k = check(e, true); if (k) mend(e, k); }); });
  window.__immune = { guard, mem: () => mem, sha256, letters, round, visible };
}
