/*
 * pipeline.js：「讓漏洞自己走完全程」那一章的兩張圖，都是網頁文字，不是畫布
 *
 * flow：路線圖。八站 × 四條道，信封沿著線走。第一步畫「現在」（每一站都掉到「人」那一道），
 *       後面八步一站一站接起來，最後一步整條亮起來。步驟由 article-fx.js 管，這裡只聽 fx:step。
 * desk：早上九點的聊天室。按了才有下文，每個決定變成一條規則。
 */
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs, parent) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); if (parent) parent.append(n); return n; };
const make = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
const ease = (k) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);

/* 折線轉彎處修圓 */
function round(P, r) {
  let d = `M${P[0][0]} ${P[0][1]}`;
  for (let i = 1; i < P.length - 1; i++) {
    const [a, b, c] = [P[i - 1], P[i], P[i + 1]], u = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, q = Math.min(r, u / 2, w / 2);
    d += `L${b[0] - ((b[0] - a[0]) / u) * q} ${b[1] - ((b[1] - a[1]) / u) * q}Q${b[0]} ${b[1]} ${b[0] + ((c[0] - b[0]) / w) * q} ${b[1] + ((c[1] - b[1]) / w) * q}`;
  }
  const z = P[P.length - 1]; return `${d}L${z[0]} ${z[1]}`;
}

export function flow(fig) {
  const board = fig.querySelector('.pl-b'), lis = [...board.querySelectorAll('li[data-s]')], hand = board.querySelector('[data-hand]'), narrow = matchMedia('(max-width: 767px)');
  const LANES = ['sys', 'fix', 'ai', 'man'], stops = lis.map((li) => LANES.slice(0, 3).filter((l) => li.querySelector('.c-' + l)));
  const svg = svgEl('svg', { class: 'pl-svg', 'aria-hidden': 'true' }); board.prepend(svg);
  const puck = make('i', 'pl-puck', '<i class="bi bi-envelope-fill"></i>'); puck.setAttribute('aria-hidden', 'true'); board.append(puck);
  let raf = 0, step = 0, G = null;

  /* 站名也能按，直接跳到那一站 */
  if (fig.fx) lis.forEach((li, k) => { const h = li.querySelector('.pl-h'), b = make('button', 'pl-h'); b.type = 'button'; b.innerHTML = h.innerHTML; b.setAttribute('aria-label', `看第 ${k + 1} 站：${h.querySelector('b').textContent}`); b.addEventListener('click', () => fig.fx && fig.fx.userGo(k + 2)); h.replaceWith(b); });

  /* 量出每一站的圓心，兩種版面共用同一套走法：S 是「往下一站」的方向，L 是「換道」的方向 */
  function measure() {
    const o = board.getBoundingClientRect(), z = o.width / board.offsetWidth || 1, flip = narrow.matches;
    const at = (n) => { const r = n.getBoundingClientRect(); return [(r.left + r.width / 2 - o.left) / z, (r.top + r.height / 2 - o.top) / z]; };
    const S = [], B = [], L = {};
    lis.forEach((li, k) => {
      const c = li.querySelector('.c-sys'), r = c.getBoundingClientRect(), p = at(c.querySelector('i'));
      S[k] = flip ? p[1] : p[0]; B[k] = flip ? (r.bottom - o.top) / z + 3 : (r.right - o.left) / z - 3;
    });
    L.sys = at(lis[0].querySelector('.c-sys i'))[flip ? 0 : 1]; L.fix = at(lis[0].querySelector('.c-fix i'))[flip ? 0 : 1]; L.ai = at(lis[0].querySelector('.c-ai i'))[flip ? 0 : 1]; const shown = (q) => [...board.querySelectorAll(q)].find((n) => n.getClientRects().length); L.man = at(shown('.c-was i, .c-out i, .c-stop i') || shown('.l-man > i'))[flip ? 0 : 1]; /* 減少動態時「現在」那幾格是藏起來的，要找看得到的來量，不然線會畫到畫面外 */
    const xy = (s, l) => (flip ? [l, s] : [s, l]), off = flip ? (L.ai - L.fix) / 2 : 33, r = flip ? 8 : 11;
    const now = [], hits = [], after = [], outs = [];
    lis.forEach((li, k) => {
      now.push(xy(S[k], L.sys)); hits.push({ i: now.length - 1, k, l: 'sys' }); now.push(xy(S[k], L.man)); hits.push({ i: now.length - 1, k, l: 'man' });
      if (k < 7) { if (!flip) now.push(xy(S[k], L.man + off)); now.push(xy(B[k], flip ? L.man : L.man + off), xy(B[k], L.sys)); }
      const st = stops[k], last = st[st.length - 1], P = [], h = [];
      if (k) { const pl = stops[k - 1], pv = pl[pl.length - 1]; P.push(xy(S[k - 1], L[pv]), xy(S[k - 1], L[pv] + off), xy(B[k - 1], L[pv] + off), xy(B[k - 1], L.sys)); }
      st.forEach((l) => { P.push(xy(S[k], L[l])); h.push({ i: P.length - 1, k, l }); });
      after.push({ P, h }); if (li.querySelector('.c-out')) outs.push({ k, P: [xy(S[k], L[last]), xy(S[k], L.man)] });
    });
    return { w: board.offsetWidth, h: board.offsetHeight, r, now: { P: now, h: hits }, after, outs, dots: lis.flatMap((_, k) => LANES.map((l) => xy(S[k], L[l]))) };
  }

  function build() {
    G = measure(); svg.replaceChildren(); svg.setAttribute('viewBox', `0 0 ${G.w} ${G.h}`); svg.setAttribute('width', G.w); svg.setAttribute('height', G.h);
    G.dots.forEach(([x, y]) => svgEl('circle', { class: 'pl-dot', cx: x, cy: y, r: 3 }, svg));
    const route = (o, cls) => { const d = round(o.P, G.r); o.g = svgEl('g', { class: cls }, svg); o.a = svgEl('path', { class: 'hz', d }, o.g); o.b = svgEl('path', { class: 'ln', d }, o.g); o.len = o.b.getTotalLength(); let t = 0; const acc = o.P.map((p, i) => (t += i ? Math.hypot(p[0] - o.P[i - 1][0], p[1] - o.P[i - 1][1]) : 0)); (o.h || []).forEach((s) => { s.at = (acc[s.i] / (t || 1)) * o.len; }); };
    route(G.now, 'pl-now'); G.after.forEach((o) => route(o, 'pl-after')); G.outs.forEach((o) => route(o, 'pl-branch'));
  }

  const reveal = (o, len) => { for (const p of [o.a, o.b]) { if (len >= o.len) { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; } else { p.style.strokeDasharray = `${Math.max(0, len)} ${o.len + 9}`; } } };
  /* 走的時候壓在線上；停下來就掛在圖示的右上角，不擋臉 */
  const park = (o, len, rest) => { const p = o.b.getPointAtLength(Math.min(len, o.len)), n = narrow.matches ? 12 : 15, [x, y] = rest ? (narrow.matches ? [3, -25] : [7, -31]) : [-n, -n + 2]; puck.classList.toggle('is-rest', !!rest); puck.style.transform = `translate(${p.x + x}px, ${p.y + y}px)`; };
  const count = (n) => { if (hand) hand.textContent = n == null ? '只做決定' : `換手 ${n} 次`; };
  const cellOf = (s) => lis[s.k].querySelector(s.l === 'man' ? '.c-was' : '.c-' + s.l);

  /* 沿著線走：到站停一下，那一站才亮 */
  function run(o, speed, rest, onHit, done) {
    const legs = []; let t = 0, from = 0;
    o.h.forEach((s) => { const d = Math.max(0, s.at - from), ms = d / speed; legs.push({ t0: t, t1: t + ms, a: from, b: s.at }); t += ms; s.t = t; t += rest; from = s.at; });
    if (o.len - from > 1) { legs.push({ t0: t, t1: t + (o.len - from) / speed, a: from, b: o.len }); t += (o.len - from) / speed; }
    o.h.forEach((s) => { const c = cellOf(s); if (c) { c.style.transitionDelay = `${Math.round(s.t)}ms`; } });
    const t0 = performance.now(), seen = new Set();
    (function tick(now) {
      const e = now - t0; let len = 0;
      for (const g of legs) { if (e >= g.t1) len = g.b; else if (e > g.t0) { len = g.a + (g.b - g.a) * ease((e - g.t0) / (g.t1 - g.t0)); break; } else break; }
      o.h.forEach((s) => { if (e >= s.t && !seen.has(s)) { seen.add(s); onHit && onHit(s); } });
      reveal(o, len); park(o, len);
      if (e < t) raf = requestAnimationFrame(tick); else { reveal(o, o.len); park(o, o.len, true); done && done(); }
    })(t0);
    return t;
  }

  function show(to, from, calm) {
    cancelAnimationFrame(raf); step = to;
    lis.forEach((li, k) => li.classList.toggle('is-now', to === k + 2));
    board.classList.toggle('is-old', to === 1); board.classList.toggle('is-all', to === 10);
    board.querySelectorAll('.pl-c, .pl-e span').forEach((n) => { n.style.transitionDelay = ''; });
    board.querySelectorAll('.is-wait').forEach((n) => n.classList.remove('is-wait'));
    build();
    const go = to > 0 && to === from + 1 && !calm, at = to - 2;
    G.now.g.style.display = to === 1 ? '' : 'none';
    G.after.forEach((o, k) => { o.g.style.display = k <= at ? '' : 'none'; o.g.classList.toggle('is-cur', k === at); });
    G.outs.forEach((o) => { o.g.style.display = o.k <= at ? '' : 'none'; });
    puck.classList.toggle('is-in', to > 0);
    if (to === 0) { count(8); return; }
    if (to === 1) {
      const end = () => { count(8); lis.forEach((li) => li.querySelector('.c-was').classList.add('is-wait')); };
      if (!go) { reveal(G.now, G.now.len); park(G.now, G.now.len, true); end(); return; }
      let n = 0; count(0); reveal(G.now, 0);
      run(G.now, narrow.matches ? 0.62 : 0.86, 210, (s) => { if (s.l === 'man') { count(++n); cellOf(s).classList.add('is-wait'); } }, end);
      return;
    }
    if (to === 10) { count(null); const o = G.after[7]; park(o, o.len, true); return; }
    const o = G.after[at], left = 7 - at || null; G.after.slice(0, at).forEach((x) => reveal(x, x.len)); G.outs.forEach((x) => reveal(x, x.len));
    if (!go) { reveal(o, o.len); park(o, o.len, true); count(left); return; }
    const out = G.outs.find((x) => x.k === at); if (out) out.g.style.display = 'none';
    const ms = run(o, narrow.matches ? 0.34 : 0.52, 320, null, () => { count(left); if (out) { out.g.style.display = ''; out.g.classList.add('is-new'); } });
    for (const [q, d] of [['.c-out', ms + 200], ['.c-stop', ms + 200], ['.pl-e span', Math.max(0, ms - 100)], ['.c-was', 120]]) { const n = lis[at].querySelector(q); if (n) n.style.transitionDelay = `${Math.round(d)}ms`; }
  }

  /* 手機上每一站的字不一樣長。先量出最高的那一站，整塊固定那麼高，「下一步」才不會跟著上下跳 */
  function level() {
    board.style.minHeight = ''; if (!narrow.matches) return; let h = 0;
    for (let s = 1; s <= 10; s++) { lis.forEach((li, k) => li.classList.toggle('is-now', s === k + 2)); board.classList.toggle('is-old', s === 1); board.classList.toggle('is-all', s === 10); h = Math.max(h, board.offsetHeight); }
    board.style.minHeight = `${h}px`;
  }

  fig.classList.add('is-live');
  fig.addEventListener('fx:step', (e) => show(e.detail.step, e.detail.prev));
  let w = 0; new ResizeObserver(() => { if (Math.abs(board.offsetWidth - w) > 1) { w = board.offsetWidth; level(); show(step, step, true); } }).observe(board);
  w = board.offsetWidth; level(); show(fig.fx ? fig.fx.step : 10, -1, true);
}

/* ---------- 早上九點的聊天室 ---------- */
export function desk(fig) {
  const qs = [...fig.querySelectorAll('.dk-q > li')], nav = fig.querySelector('.dk-nav'), book = fig.querySelector('.dk-book ul'), empty = fig.querySelector('.dk-none'), end = fig.querySelector('.dk-end'), stair = fig.querySelector('.dk-stair');
  const picked = new Map(); let cur = 0;
  const tabs = qs.map((li, i) => { const b = make('button', 'sh-chip', `<small>${li.dataset.x || i + 1}</small><span>${li.dataset.t}</span>`); b.type = 'button'; b.addEventListener('click', () => show(i, true)); nav.append(b); return b; });
  const put = (who, lv, note) => { const m = stair.querySelector(`[data-who="${who}"]`); if (!m) return; m.dataset.lv = lv; m.querySelector('em').textContent = lv; m.querySelector('small').textContent = note; };
  const start = [...stair.querySelectorAll('[data-who]')].map((m) => [m.dataset.who, m.dataset.lv, m.querySelector('small').textContent]);

  function stairs() {   /* 樓梯的樣子由目前選了什麼決定，換選別的不會疊加 */
    start.forEach((s) => put(...s)); stair.classList.remove('is-bump');
    picked.forEach((o) => { if (o.dataset.who) put(o.dataset.who, o.dataset.lv, o.dataset.note); });
  }
  function rules() {
    const list = [...picked.entries()].sort((a, b) => a[0] - b[0]).map(([, o]) => o.querySelector('.dk-rule').textContent.replace(/^.+?：/, '')); book.replaceChildren(...list.map((t) => make('li', '', t))); empty.hidden = list.length > 0;
    const four = [0, 1, 2, 3].every((i) => picked.has(i)); end.hidden = !four;
  }
  function choose(li, i, opt) {
    picked.set(i, opt); li.querySelectorAll('.dk-opt').forEach((o) => { const on = o === opt; o.classList.toggle('is-on', on); o.querySelector('button').setAttribute('aria-pressed', on); o.querySelector('.dk-res').hidden = !on; });
    tabs[i].classList.add('is-done'); tabs[i].querySelector('small').textContent = '✓'; stairs(); rules();
    const nx = li.querySelector('.dk-next'); nx.hidden = false; if (opt.dataset.bump) { void stair.offsetWidth; stair.classList.add('is-bump'); }
  }
  function show(i, focus) { cur = i; qs.forEach((li, k) => { li.hidden = k !== i; }); tabs.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-pressed', k === i); }); if (focus && window.innerWidth < 768) fig.querySelector('.dk-nav').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }

  qs.forEach((li, i) => {
    li.querySelectorAll('.dk-opt').forEach((o) => { const t = o.querySelector('b'), b = make('button', 'sh-btn', t.innerHTML); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); t.replaceWith(b); o.querySelector('.dk-res').hidden = true; b.addEventListener('click', () => choose(li, i, o)); });
    const nx = make('button', 'sh-btn is-gold dk-next', i < qs.length - 1 ? `${qs[i + 1].dataset.x || '下一則'}：${qs[i + 1].dataset.t} <i class="bi bi-chevron-right" aria-hidden="true"></i>` : '從第一則再看一次'); nx.type = 'button'; nx.hidden = true; nx.addEventListener('click', () => { show((i + 1) % qs.length, true); tabs[cur].focus({ preventScroll: true }); }); li.append(nx);
  });
  const stop = fig.querySelector('.dk-stop'); if (stop) { const say = stop.querySelector('p'), was = say.innerHTML, b = make('button', 'sh-btn is-red', '全部停下'); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); stop.querySelector('b').replaceWith(b); b.addEventListener('click', () => { const on = stop.classList.toggle('is-on'); b.textContent = on ? '恢復' : '全部停下'; b.setAttribute('aria-pressed', on); say.innerHTML = on ? '停了。還沒換的先都不換，網站照樣開著。' : was; }); }
  fig.classList.add('is-live', 'is-inview'); rules(); stairs(); show(0);
}

export default function () {
  const a = document.querySelector('.sh-pl'), b = document.querySelector('.sh-desk');
  const go = (fig, fn) => { try { fn(fig); } catch (e) { console.error('這張圖沒有動起來', e); } };
  if (a) go(a, flow);   /* 沒有動畫的時候，畫的是最後一步 */
  if (b) go(b, desk);
}
