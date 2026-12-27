// walk.js — AI Agent 導入、Web3 技術顧問兩頁共用：走進地形。捲到哪一題，鏡頭就走到哪個路口；
// AI 頁的答案讓路上的山坡隆起，Web3 頁有更合適的做法就轉出去。題目與結論在 _data/advisory.yml，判斷在 routes.js。
import { Terrain } from './terrain.js?v=20261227-1';
import { judgeWork, judgeChain, briefWork, briefChain, slopes } from './routes.js?v=20261227-1';

const root = document.getElementById('walk'); const kind = root.dataset.walk; const web3 = kind === 'web3';
const data = JSON.parse(document.getElementById('walk-data').textContent); const n = data.quiz.length;
const form = document.getElementById('route'); const rows = [...form.querySelectorAll('fieldset')]; const jobs = [...form.querySelectorAll('[data-job]')];
const out = Object.fromEntries([...root.querySelectorAll('[data-out]')].map((e) => [e.dataset.out, e])); const pins = [...root.querySelectorAll('[data-pin]')];
const wide = matchMedia('(min-width: 1000px)'); const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 地形 ---------- */
const gap = web3 ? 1.12 : 1.45; const AT = data.quiz.map((_, i) => [(i % 2 ? -1 : 1) * (web3 ? 0.2 : 0.24), 1.3 + i * gap]); const END = [0, 1.3 + n * gap + (web3 ? 0.15 : 0)];
const RISE = [0.001, 0.36, 1.02];
const SIDES = [[-2.5, 0.9, 1.0, 0.9, 0.8], [2.7, 1.2, 1.15, 0.95, 0.9], [-2.9, 2.8, 1.5, 1.05, 1.0], [2.6, 3.4, 1.3, 0.9, 1.0], [-2.5, 4.9, 1.25, 0.9, 0.95], [3.0, 5.6, 1.75, 1.1, 1.1], [-3.0, 7.0, 1.9, 1.15, 1.0], [2.4, 7.8, 1.45, 0.95, 0.9], [-1.1, 9.2, 1.7, 1.1, 0.9], [1.3, 9.8, 2.1, 1.2, 0.9]];
const gates = web3 ? [] : AT.map(([x, y]) => ({ x, y, a: RISE[0], w: 0.6, d: 0.42 }));
const small = !wide.matches;
let now = 0; let want = 0; let clock = 0;
const mix = (a, b, t) => a + (b - a) * t; const ease = (t) => t * t * (3 - 2 * t);
// 鏡頭（減少動態時直接切換，不滑動）：先在入口看全景，走到每個路口，最後升高回頭看整條路（手機的地形條矮，拉遠一點，終點的名字才不會被切掉）
const VIEW = [{ eye: [0, -2.5, 2.05], at: [0, 3.2, 0.3], in: web3 ? 0.1 : 0.2 }, ...AT.map(([x, y]) => ({ eye: [x * 0.5, y - 2.5, 1.5], at: [x * 0.8, y + 0.5, 0.18], in: 0.4 })), small ? { eye: [0, -0.5, 6.1], at: [0, 1.3 + n * gap * 0.74, 0], in: 0 } : { eye: [0, 0.2, 5.4], at: [0, 1.3 + n * gap * 0.62, 0], in: 0.4 }];
function cam(ratio, w) {
  const t = performance.now(); now = still ? Math.round(want) : now + (want - now) * (1 - Math.exp(-Math.min(0.05, (t - clock) / 1000) * 3.2)); clock = t;
  const i = Math.min(VIEW.length - 2, Math.floor(now)); const k = ease(Math.min(1, now - i)); const [a, b] = [VIEW[i], VIEW[i + 1]];
  const up = w < 1000 && now < n + 0.5 ? 0.75 : 0; // 手機的地形條矮，鏡頭抬高一點，路口才不會擠成一團
  return { eye: a.eye.map((v, j) => mix(v, b.eye[j], k) + (j === 2 ? up * (1 - Math.max(0, now - n + 0.5)) : 0)), at: a.at.map((v, j) => mix(v, b.at[j], k)), fov: ratio > 1.2 ? 0.78 : 0.92, shift: [w >= 1000 ? mix(a.in, b.in, k) : 0, w >= 1000 ? 0 : 0.08] };
}
const tone = web3 ? '#ffc93d' : '#5b9bff'; const box = document.getElementById('sv-map');
const map = new Terrain(box, { stage: root, rough: 1.15, lo: [-5, -1.6], hi: [5, 11], bend: 1.35, levels: 15, top: 1.6, amp: 0.26, sway: 0.03, deep: 2.6, road: small ? 11 : 17, grid: small ? [130, 190] : [240, 330], fog: [6.2, 10.4], tone: [tone, tone], roadTone: web3 ? '#ffe9a8' : '#ffd36a', hills: [...gates, ...SIDES.map(([x, y, a, w, d]) => ({ x, y, a, w, d }))], cam });
const spots = [...AT, END]; const exit = root.querySelector('[data-exit]'); let turn = null;
// 遠處的路口擠在一起：眼前這一站一定寫名字，再放終點，其餘由近到遠，會疊到就先不寫
const long = pins.map((p) => p.querySelector('i').textContent.length * 15 + 26); let near = -1;
map.marks.push((t) => {
  const at = spots.map((q) => t.spot(...q)); const used = []; const hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  pins.forEach((p, i) => { const s = at[i]; p.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`; p.style.opacity = s.w < 0.9 || s.x < 0 || s.x > t.w ? 0 : t.behind(...spots[i]) ? 0.3 : 1; });
  if (exit && turn) { const s = t.spot(...turn); exit.style.transform = `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`; exit.style.opacity = s.w > 0.9 ? 1 : 0; }
  [...new Set([near, n, ...AT.keys()])].forEach((i) => { if (i < 0) return; const { x, y } = at[i]; const me = [x - long[i] / 2, y - 53, x + long[i] / 2, y - 22]; const shy = i !== near && (used.some((u) => hit(me, u)) || at.some((s, k) => k !== i && hit(me, [s.x - 17, s.y - 17, s.x + 17, s.y + 17]))); if (!shy) used.push(me); pins[i].classList.toggle('is-shy', shy); });
});

/* ---------- 捲到哪裡，走到哪裡 ---------- */
const stops = [...rows, out.box];
function follow() {
  const line = innerHeight * (wide.matches ? 0.56 : 0.7); const ys = stops.map((e) => { const r = e.getBoundingClientRect(); return r.top + Math.min(r.height, 340) / 2 - line; }); const top = root.getBoundingClientRect().top - Math.min(0, scrollY);
  const all = [Math.min(top - 1, ys[0] - innerHeight * 0.7), ...ys]; let i = all.findIndex((y) => y > 0); if (i < 0) i = all.length; want = i === 0 ? 0 : i === all.length ? all.length - 1 : i - 1 + all[i - 1] / (all[i - 1] - all[i]);
  root.classList.toggle('is-in', want > 0.55); root.classList.toggle('is-end', want > n + 0.6); near = Math.round(want) - 1; pins.forEach((p, k) => p.classList.toggle('is-near', k === near)); map.run(true);
}
addEventListener('scroll', follow, { passive: true }); addEventListener('resize', follow); follow();

/* ---------- 作答 ---------- */
let asked = false; let note = ''; let own = 0; // own＝按過的例子（-1：訪客自己的）；答案改過就不再掛它的名字
root.querySelectorAll('fieldset, [data-job]').forEach((e) => { e.disabled = false; }); // 程式載入了才開放作答，不然答案改了、結論不會跟著變
const picks = () => rows.map((r) => { const v = r.querySelector('input:checked'); return v ? (web3 ? v.value === '1' : +v.value) : null; });
const same = (a, b) => a.every((v, i) => v === b[i]); const preset = (j) => (web3 ? data.quiz.map((_, i) => (j.stop < 0 || i < j.stop ? true : i === j.stop ? false : null)) : j.a);
const list = (items) => items.map((t) => { const li = document.createElement('li'); li.textContent = t; return li; });
// 兩個顧問頁各記各的（brief:ai_route、brief:web3_route），不會和教育區排好的課程建議互相蓋掉
function keep() { try { if (note) sessionStorage.setItem(`brief:${kind}_route`, note); } catch (e) { /* 存不了就只帶人過去 */ } }
function paint(user) {
  const a = picks(); const job = own < 0 || !same(preset(data.jobs[own]), a) ? -1 : own; const name = job < 0 ? '' : data.jobs[job].t; let title; let text; let todo = []; let level; let go; note = '';
  jobs.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.job === job)));
  if (web3) {
    const r = judgeChain(a); const q = data.quiz[r.stop]; level = r.maybe ? 'maybe' : q ? 'stop' : 'open';
    const gap = !q && !r.maybe && a.some((v, i) => i > r.next && v != null); title = r.maybe ? data.verdicts.maybe.t : q ? `${data.verdicts.stop.t}${q.use}` : gap ? `先回答第 ${r.next + 1} 題` : '走完六題，就知道下一步'; text = r.maybe ? data.verdicts.maybe.s : q ? q.why : gap ? '前面有一題還沒答，答完才看得出該不該停。' : '一題一題往下答，有更合適的做法就可以先停。';
    rows.forEach((e, i) => { const off = r.stop >= 0 && i > r.stop; e.disabled = off; e.classList.toggle('is-off', off); e.classList.toggle('is-stop', i === r.stop); }); pins.forEach((p, i) => { p.dataset.k = i === n ? (r.maybe ? 'end' : '') : r.stop >= 0 && i > r.stop ? '' : a[i] === true ? '0' : a[i] === false ? '2' : ''; });
    const side = r.stop % 2 ? -1 : 1; const til = r.stop >= 0 ? r.stop : r.maybe ? n : r.next; const way = [[0, -1.5], [0.06, 0], ...AT.slice(0, Math.min(n, til + 1)), ...(r.maybe ? [END] : [])]; if (r.stop >= 0) { const [x, y] = AT[r.stop]; way.push([x + side * 0.7, y + 0.42], [x + side * 1.6, y + 0.5]); turn = [x + side * 0.92, y + 0.46]; exit.firstChild.textContent = q.use; } else turn = null; exit.hidden = !turn; map.route(way, true); map.walk(1);
    note = briefChain(data, name, a);
  } else {
    const r = judgeWork(a); level = r.level; const v = data.verdicts[level]; title = v ? v.t : '四題都答完，路就走通了'; text = v ? v.s : `還有 ${r.left} 題沒答。`; todo = v ? [...r.big, ...r.small].map((i) => data.quiz[i].o[a[i]].s) : [];
    const s = slopes(a); AT.forEach((_, i) => map.raise(i, RISE[s[i] || 0])); pins.forEach((p, i) => { p.dataset.k = i === n ? (level === 'go' || level === 'prep' ? 'end' : '') : s[i] == null ? '' : String(s[i]); });
    if (map.path.length < 2) map.route([[0, -1.5], [0.06, 0], ...AT, END]); const hit = r.big.length ? r.big[0] : r.left ? a.findIndex((k) => k == null) : -1; go = hit < 0 ? 1 : (hit + 2 - 0.36) / (n + 2); map.walk(go);
    note = briefWork(data, name, a);
  }
  out.box.dataset.level = level; out.title.textContent = title; out.text.textContent = text; out.todo.replaceChildren(...list(todo)); out.todo.hidden = !todo.length; if (out.head) { out.head.hidden = !todo.length; out.head.textContent = level === 'skip' ? '真的要做，得先處理這幾件事' : '動手之前先做'; }
  out.tip.textContent = `${name ? `例子「${name}」：` : ''}${title}`; out.go.hidden = !note; out.go.textContent = '帶著這個結果來信';
  out.as.textContent = name ? `例子：${name}。前提是${data.jobs[job].as}。` : note ? '這是照你自己的答案算的。' : '';
  if (user && note && !asked) { asked = true; if (window.gtag) window.gtag('event', 'advisory_decide', { place: `${kind}_route`, choice: level, from_page: location.pathname }); }
}
form.addEventListener('change', () => { asked = false; paint(true); });
form.addEventListener('submit', (e) => e.preventDefault());
jobs.forEach((b) => b.addEventListener('click', () => {
  own = +b.dataset.job; const j = data.jobs[own]; const a = j ? preset(j) : data.quiz.map(() => null); asked = !j;
  rows.forEach((r, i) => r.querySelectorAll('input').forEach((x) => { x.checked = a[i] != null && (web3 ? (x.value === '1') === a[i] : +x.value === a[i]); })); paint(true);
  if (!j) rows[0].scrollIntoView({ block: wide.matches ? 'center' : 'start', behavior: still ? 'auto' : 'smooth' });
}));
out.go.addEventListener('pointerdown', keep);
out.go.addEventListener('click', () => { keep(); if (window.gtag) window.gtag('event', 'contact_cta_click', { cta_type: `${kind}_route`, service: out.go.dataset.service, cta_position: 'route', from_page: location.pathname }); });
paint(false);
// 按上一頁回來時，瀏覽器會把選過的答案放回去，但不會通知程式：等它放完再照答案重算一次
addEventListener('pageshow', () => setTimeout(() => { const a = picks(); const j = data.jobs.findIndex((x) => same(preset(x), a)); if (own < 0 || !same(preset(data.jobs[own]), a)) own = j; paint(false); }, 60));
