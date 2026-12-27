// climb.js — Agentic Engineering 系列頁：一座山、三段路、一篇一站。
// 挑你的工作 → 亮出先讀的四站；往下捲 → 鏡頭跟著目前這一篇往上走。站的順序＝頁面清單的順序，不另存一份。
import { Terrain } from './terrain.js?v=20261227-1';

const root = document.getElementById('climb'); const box = document.getElementById('cm-map'); const rows = [...root.querySelectorAll('[data-stop]')]; const parts = [...root.querySelectorAll('[data-part]')]; const asks = [...root.querySelectorAll('[data-role]')];
const wide = matchMedia('(min-width: 1000px)'); const still = matchMedia('(prefers-reduced-motion: reduce)').matches; const n = rows.length; const { sin, PI } = Math;
const mix = (a, b, t) => a + (b - a) * t; const lerp = (a, b, t) => a.map((v, i) => mix(v, b[i], t)); const ease = (t) => t * t * (3 - 2 * t);

const HILLS = [[0, 0.3, 2.5, 2.2, 2.3], [-3.7, 1.9, 1.3, 1.3, 1.2], [3.9, 1.5, 1.45, 1.4, 1.3], [-5.4, 4.0, 1.8, 1.6, 1.5], [5.2, 4.4, 2.0, 1.7, 1.5], [-2.2, 5.0, 1.5, 1.4, 1.2], [2.2, 5.6, 1.7, 1.5, 1.3]];

// 鏡頭：k 是目前在第幾站（−1＝看整座山，n＝山頂回頭看）
const far = (w) => (w >= 1000 ? { eye: [0.5, -8.4, 2.5], at: [0, -0.4, 1.0] } : { eye: [0.2, -7.4, 2.5], at: [0, -0.4, 1.2] });
let now = -1; let want = -1; let clock = 0; let roadTo = 1;
function cam(ratio, w) {
  const t = performance.now(); now = still ? want : now + (want - now) * (1 - Math.exp(-Math.min(0.05, (t - clock) / 1000) * 3)); clock = t; const a = far(w); const k = Math.max(0, Math.min(n - 1, now)); const i = Math.floor(k); const p = lerp(STOP[i], STOP[Math.min(n - 1, i + 1)], ease(k - i)); const z = map ? map.height(...p) : 0;
  const side = w >= 1000 ? 0.86 : 0.55; const near = { eye: [p[0] * (side - 0.2) + 0.35, p[1] - 3.1, z + 1.15], at: [p[0] * side, p[1] + 0.35, z + 0.12] }; const e = ease(Math.max(0, Math.min(1, now + 1))) * (1 - ease(Math.max(0, Math.min(1, now - n + 1))));
  return { eye: lerp(a.eye, near.eye, e), at: lerp(a.at, near.at, e), fov: ratio > 1.2 ? 0.52 : 0.58, shift: [w >= 1000 ? mix(0.46, 0.66, e) : 0, w >= 1000 ? 0.02 : mix(0.13, 0, e)] };
}
let map = null; map = new Terrain(box, { stage: root, rough: 0.82, lo: [-8, -7], hi: [8, 9], levels: 13, top: 2.3, amp: 0.2, sway: 0.05, road: wide.matches ? 9 : 7, lift: wide.matches ? 0.02 : 0.05, grid: wide.matches ? [330, 330] : [230, 230], fog: [8.6, 14.5], tone: ['#5b9bff', '#5b9bff'], roadTone: '#ffc93d', hills: HILLS.map(([x, y, a, w, d]) => ({ x, y, a, w, d })), cam });

// 山路：左右來回，每一刻都站在該有的高度上（從山腳往內找第一個夠高的地方），所以會自己繞過稜線，像真的山徑
const LEGS = 6; const N = 210; const [px, py] = map.summit(0); const high = map.height(px, py); const zig = (t) => (2 / PI) * Math.asin(sin(PI * t * LEGS));
let ys = Array.from({ length: N + 1 }, (_, i) => { const t = i / N; const x = px + zig(t) * mix(1.62, 0.1, t ** 0.8); const goal = mix(0.42, high * 0.97, t ** 0.92); let y = -4.2; while (y < py && map.height(x, y) < goal) y += 0.012; return [x, y]; });
for (let k = 0; k < 6; k++) ys = ys.map(([x, y], i) => (i && i < N ? [(ys[i - 1][0] + x * 2 + ys[i + 1][0]) / 4, (ys[i - 1][1] + y * 2 + ys[i + 1][1]) / 4] : [x, y]));
const road = (t) => { const f = Math.max(0, Math.min(1, t)) * N; const i = Math.min(N - 1, Math.floor(f)); return lerp(ys[i], ys[i + 1], f - i); };
const STOP = rows.map((_, i) => road((i + 0.35) / (n - 0.3)));
map.route(ys.filter((_, i) => i % 2 === 0), true); map.walk(1);

// 每一站一盞燈；三段路各一面旗
const layer = document.createElement('div'); layer.className = 'cm__pins'; box.append(layer); const make = (cls, text = '') => { const e = document.createElement('i'); e.className = cls; if (text) e.textContent = text; layer.append(e); return e; };
const lamps = STOP.map(() => make('cm__p')); const heads = parts.map((p) => rows.indexOf(p.nextElementSibling.querySelector('[data-stop]'))); const flags = parts.map((p) => make('cm__f', p.dataset.part)); const tag = make('cm__now'); const tip = make('cm__t');
let mine = []; let at = []; let over = -1;
// 先讀的四站靠太近時，號碼往兩邊讓開，再用細線連回真正的位置
function apart(gap) {
  const q = mine.map((k) => ({ x: at[k].x, y: at[k].y })); for (let r = 0, busy = true; busy && r < 40; r++) { busy = false; for (let i = 0; i < q.length; i++) for (let j = i + 1; j < q.length; j++) { const dx = q[j].x - q[i].x || 0.1; const dy = q[j].y - q[i].y; const d = Math.hypot(dx, dy); if (d < gap - 0.5) { const m = (gap - d) / 2 / d; q[i].x -= dx * m; q[i].y -= dy * m; q[j].x += dx * m; q[j].y += dy * m; busy = true; } } }
  return q;
}
map.marks.push((t) => {
  at = STOP.map((q) => t.spot(...q, 0.03)); const put = (e, s) => { e.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`; };
  const q = want < 0 ? apart(wide.matches ? 38 : 30) : []; lamps.forEach((e, i) => { const s = q[mine.indexOf(i)] || at[i]; put(e, s); e.style.opacity = at[i].w < 0.8 ? 0 : 1; if (s !== at[i]) { const dx = at[i].x - s.x; const dy = at[i].y - s.y; e.style.setProperty('--d', `${Math.hypot(dx, dy).toFixed(1)}px`); e.style.setProperty('--r', `${Math.atan2(dy, dx).toFixed(3)}rad`); } }); flags.forEach((e, i) => { const s = at[heads[i]]; put(e, { x: s.x + 20, y: s.y }); e.style.opacity = now < -0.35 && !mine.some((k) => Math.abs(at[k].y - s.y) < 30 && at[k].x > s.x - 20 && at[k].x < s.x + 130) ? 1 : 0; }); if (near >= 0) put(tag, at[near]); tag.style.opacity = near >= 0 && now > -0.4 ? 1 : 0;
  if (over >= 0) put(tip, { x: Math.max(160, Math.min(t.w - 170, at[over].x)), y: at[over].y }); tip.style.opacity = over >= 0 ? 1 : 0;
});
let near = -1; const bar = document.createElement('p'); bar.className = 'cm__bar'; bar.append(document.createElement('b'), document.createElement('span'), document.createElement('i')); box.append(bar); // 手機：進了清單，山縮成這一條
function paint() {
  const reach = want < 0 ? n : near; lamps.forEach((e, i) => { const k = mine.indexOf(i); e.className = `cm__p${want < 0 && mine.length && k < 0 ? ' is-dim' : ''}${want >= 0 && i > reach ? ' is-next' : ''}${want < 0 && k >= 0 ? ' is-mine' : ''}${want >= 0 && i === near ? ' is-near' : ''}`; e.textContent = want < 0 && k >= 0 ? i + 1 : ''; });
  rows.forEach((r, i) => r.classList.toggle('is-near', i === near)); tag.textContent = near < 0 ? '' : `第 ${near + 1} 站`; if (near >= 0) { const s = heads.filter((h) => h <= near).length; bar.firstChild.textContent = `第 ${s} 段・${parts[s - 1].dataset.part}`; bar.children[1].textContent = `第 ${near + 1} 站／共 ${n} 站`; bar.style.setProperty('--p', ((near + 1) / n).toFixed(3)); } map.walk(want < 0 ? 1 : (near + 0.35) / (n - 0.3)); map.run(true);
}
function pick(i, by) {
  asks.forEach((b, k) => { b.setAttribute('aria-expanded', String(k === i)); document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-on', k === i); });
  mine = [...document.querySelectorAll(`#cm-r${i} [data-to]`)].map((e) => +e.dataset.to); paint(); if (by && window.gtag) window.gtag('event', 'advisory_decide', { place: 'agentic_series', choice: asks[i].textContent.trim(), from_page: location.pathname });
}
asks.forEach((b, i) => b.addEventListener('click', () => pick(i, true)));

// 滑過一盞燈，寫出那一站是哪一篇；點下去，捲到那一篇（鍵盤和手機直接用左邊的清單）
if (matchMedia('(hover: hover)').matches) {
  const aim = (e) => { const r = box.getBoundingClientRect(); let d = 24; let k = -1; if (e) at.forEach((s, i) => { const v = Math.hypot(s.x - e.clientX + r.left, s.y - e.clientY + r.top); if (v < d && s.w > 0.8) { d = v; k = i; } }); if (k === over) return; over = k; box.style.cursor = k < 0 ? '' : 'pointer'; if (k >= 0) tip.textContent = `${k + 1}　${rows[k].querySelector('h3').textContent}`; map.run(true); };
  box.addEventListener('pointermove', aim); box.addEventListener('pointerleave', () => aim(null)); box.addEventListener('click', () => { if (over >= 0) rows[over].scrollIntoView({ block: 'center', behavior: still ? 'instant' : 'smooth' }); });
}

// 捲到哪一篇，就走到哪一站
let grid = false;
function follow() {
  if (grid) { root.classList.remove('is-in'); if (want !== -1 || near !== -1) { want = near = -1; paint(); } return; }
  const line = innerHeight * (wide.matches ? 0.5 : 0.62); let i = -1; rows.forEach((r, k) => { if (r.getBoundingClientRect().top < line) i = k; }); const end = root.getBoundingClientRect().bottom < innerHeight * 0.9; const go = end ? n : i; root.classList.toggle('is-in', i >= 0);
  if (go !== want || i !== near) { want = go; near = i; paint(); }
}
// 沿著山路讀，或排成大圖卡片；記住上次選的
const looks = [...document.querySelectorAll('#cm-v button')]; const SIZE = rows[0].querySelector('img').sizes; document.getElementById('cm-v').hidden = false;
function look(v) { grid = v === 'card'; root.classList.toggle('is-grid', grid); looks.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v))); rows.forEach((r) => { r.querySelector('img').sizes = grid ? '(max-width: 699px) 92vw, 420px' : SIZE; }); follow(); }
looks.forEach((b) => b.addEventListener('click', () => { const y = b.getBoundingClientRect().top; look(b.dataset.v); scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' }); try { localStorage.setItem('series_look', b.dataset.v); } catch (e) { /* 不能存就只管這一次 */ } if (window.gtag) window.gtag('event', 'advisory_decide', { place: 'series_look', choice: b.dataset.v, from_page: location.pathname }); }));
try { if (localStorage.getItem('series_look') === 'card') look('card'); } catch (e) { /* 讀不到就沿著山路 */ }
addEventListener('scroll', follow, { passive: true }); addEventListener('resize', follow); pick(0); follow(); paint();
