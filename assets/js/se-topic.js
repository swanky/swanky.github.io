/* 軟體工程主題頁共用的互動，版型 _layouts/se-topic.html。各主題自己的大圖和練習，寫在 se-topic-<代號>.js。
   文字都在 HTML 裡，這裡只做：換角度上色、側邊說明、複製交代、前三個主題的練習、記住勾選。
   calc 是純計算，tests/se-topics.test.mjs 會核對畫面上寫出來的數字；改規則前先跑測試。 */

/* ── 計算 ── */
/* 練習一：報名程式。bug＝把哪一行改壞，'' 是原本的樣子；回傳畫面反應、報名人數、走過哪幾行 */
const app = (bug) => ({ n, name = true, phone = true }) => {
  const hit = [1];
  if (!name && bug !== 'noname') return { say: '擋下', n, hit: [1, 2] };
  if (bug === 'phone' && !phone) return { say: '擋下', n, hit };
  hit.push(3);
  const open = bug === 'nocap' ? true : bug === 'lte' ? n <= 30 : bug === 'lt29' ? n < 29 : n < 30;
  if (!open) return { say: '額滿', n, hit: [...hit, 5] };
  return { say: '收下', n: bug === 'noinc' ? n : n + 1, hit: [...hit, 4] };
};
const TESTS = [
  ['n0', '還沒有人報名，第 1 位來了', '收下，人數變 1', { n: 0 }],
  ['n10', '已報名 10 人，再來一位', '收下，人數變 11', { n: 10 }],
  ['n29', '已報名 29 人，再來一位', '收下，人數變 30', { n: 29 }],
  ['n30', '已報名 30 人，再來一位', '顯示已額滿', { n: 30 }],
  ['n40', '假裝已經 40 人，再來一位', '顯示已額滿', { n: 40 }],
  ['noname', '姓名沒填就送出', '擋下來', { n: 10, name: false }],
  ['nophone', '電話沒填就送出', '照樣收下', { n: 10, phone: false }],
  ['none', '姓名和電話都沒填', '擋下來', { n: 10, name: false, phone: false }],
];
const BUGS = [
  ['lte', '「不到 30 人」改成「30 人以內」'], ['lt29', '「不到 30 人」改成「不到 29 人」'], ['nocap', '檢查名額的那一行整個拿掉'],
  ['noname', '不再檢查姓名'], ['phone', '多了一條：電話也一定要填'], ['noinc', '收下了，人數卻忘記加 1'],
];
const LINES = [['看姓名有沒有填'], ['沒填：擋下來，請他補填', 1], ['看是不是還不到 30 人'], ['還不到：收下，人數加 1', 1], ['滿了：顯示「已額滿」', 1]];
const good = app('');
const catches = (t, b) => { const a = good(t[3]), z = app(b)(t[3]); return a.say !== z.say || a.n !== z.n; };
const score = (ts) => ({ lines: new Set(ts.flatMap((t) => good(t[3]).hit)).size, got: BUGS.filter(([b]) => ts.some((t) => catches(t, b))).length });
export const calc = {
  TESTS, BUGS, good, catches, score,
  /* 八條挑四條的每一種挑法 */
  every: () => [...Array(256).keys()].map((m) => TESTS.filter((_, i) => m >> i & 1)).filter((t) => t.length === 4).map(score),
  /* 練習二：每分鐘 1,000 人，看到 5 次失敗才響，響了 10 分鐘後退回。r＝每幾人有 1 人碰到，p＝先放給幾成的人 */
  canary: (r) => [1, .5, .1, .01].map((p) => { const bad = 1000 * p / r; return { p, wait: 5 / bad, hurt: 5 + 10 * bad }; }),
  mins: (m) => m < 1 ? `${Math.round(m * 60)} 秒` : m < 60 ? `${Math.round(m)} 分鐘` : m < 2880 && m % 60 ? `${Math.floor(m / 60)} 小時 ${Math.round(m % 60)} 分` : `${Math.round(m / 60)} 小時`,
  /* 練習三：三件事各要五天，一個人做，同時最多 w 件輪流。day＝每天在做哪一件，end＝每一件第幾天做完 */
  plan(w) {
    const left = [5, 5, 5], day = [], end = [];
    let open = [], next = 0, turn = 0;
    for (let d = 0; d < 15; d++) {
      while (open.length < w && next < 3) open.push(next++);
      const k = open[turn % open.length];
      day.push(k);
      if (!--left[k]) { end[k] = d + 1; turn = open.indexOf(k); open = open.filter((x) => x !== k); } else turn = (turn + 1) % open.length;
    }
    return { day, end };
  },
};

/* ── 畫面 ── */
const start = () => {
  const root = document.getElementById('main'), topic = root.dataset.topic;
  const $ = (id) => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const ui = JSON.parse($('tp-ui').textContent), box = $('mapbox'), cells = all('.it', box), dots = all('[data-c]', box);
  const byId = new Map(cells.map((b) => [b.dataset.it, b]));
  const orig = new Map(cells.map((b) => { const s = b.querySelector('small'); return [b, { ic: b.firstElementChild.innerHTML, s: s.textContent, lang: s.lang }]; }));
  const sprite = cells[0].querySelector('use').getAttribute('href').split('#')[0];
  const ic = (n) => `<svg class="ic" aria-hidden="true"><use href="${sprite}#${n}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const ga = (name, more) => { if (window.gtag) window.gtag('event', name, { topic, ...more }); };
  const small = matchMedia('(max-width: 960px)');

  /* 換個角度看 */
  const AIC = ['#1c7a55', '#264b9d', '#b23a22'], AII = ['bot', 'mouse-pointer-click', 'user-round'], WHI = ['user-round', 'users', 'briefcase'], LVC = [['#1c1a17', '#ffcf4d'], ['#264b9d', '#fff'], ['#fff', '#1c1a17']];
  let view = 'map', filt = '';
  /* 手上的事：直接讀交代單。數字＝先後，＋＝遇到再加 */
  const jobs = all('.slip').map((s) => ({ ids: s.dataset.ids.split(','), add: all('[data-add]', s).flatMap((l) => l.dataset.add.split(',')) }));
  const step = (id) => { const j = jobs[filt - 1], k = j.ids.indexOf(id); return k >= 0 ? String(k + 1) : j.add.includes(id) ? '＋' : ''; };
  const key = (b) => view === 'map' ? '1' : view === 'inc' ? (b.dataset.inc ? '1' : '') : view === 'sit' ? step(b.dataset.it) : b.dataset[view];
  const hue = (k) => view === 'lv' ? LVC[k] : view === 'ai' || view === 'who' ? [AIC[k], '#fff'] : view === 'inc' && k ? ['#b23a22', '#fff'] : view === 'sit' && k ? (k === '＋' ? ['#fff', '#1c1a17'] : ['#1c1a17', '#ffcf4d']) : null;
  const label = (b) => ({ lv: () => ui.levels[b.dataset.lv], ai: () => ui.ai[b.dataset.ai], role: () => b.dataset.role, org: () => ui.org[b.dataset.org], who: () => ui.who[b.dataset.who], inc: () => b.dataset.inc }[view] || (() => ''))();
  const paint = () => {
    const dim = (k) => view === 'inc' || view === 'sit' ? !k : !!filt && k !== filt;
    dots.forEach((e) => { const k = key(byId.get(e.dataset.c)), c = hue(k); e.classList.toggle('off', dim(k)); e.style.background = c ? c[0] : ''; });
    cells.forEach((b) => {
      const k = key(b), c = hue(k), o = orig.get(b), s = b.querySelector('small'), text = label(b);
      b.classList.toggle('off', dim(k)); b.classList.toggle('hc', !!c);
      if (c) { b.style.setProperty('--hc', c[0]); b.style.setProperty('--ht', c[1]); }
      b.firstElementChild.innerHTML = view === 'lv' ? +k + 1 : view === 'ai' ? ic(AII[k]) : view === 'who' ? ic(WHI[k]) : view === 'sit' && k ? k : o.ic;
      s.textContent = text || o.s; if (text) s.removeAttribute('lang'); else s.lang = o.lang;
    });
  };
  const count = (f) => cells.filter(f).length;
  const chip = (k, text, n, icon = '', css = '') => `<button type="button" data-filt="${esc(k)}" aria-pressed="${filt === String(k)}"${css ? ` style="${css}"` : ''}>${icon}${esc(text)}<b>${n}</b></button>`;
  const pickJob = () => `<select data-sit aria-label="你手上是哪一種事">${all('.job__l > *').reduce((h, e) => h + (e.dataset.job ? `<option value="${e.dataset.job}"${e.dataset.job === filt ? ' selected' : ''}>${esc(e.textContent)}</option>` : `${h ? '</optgroup>' : ''}<optgroup label="${esc(e.textContent)}">`), '')}</optgroup></select><button type="button" data-slipto="${filt}">看整張交代單</button>`;
  const legend = () => {
    const by = (d) => (l, k) => count((b) => b.dataset[d] === String(k));
    const draw = {
      map: () => '',
      lv: () => ui.levels.map((l, k) => chip(k, l, by('lv')(l, k), `<i>${k + 1}</i>`, `--hc:${LVC[k][0]};--ht:${LVC[k][1]}`)).join(''),
      ai: () => ui.ai.map((l, k) => chip(k, l, by('ai')(l, k), `<i>${ic(AII[k])}</i>`, `--hc:${AIC[k]}`)).join(''),
      org: () => ui.org.map((l, k) => chip(k, l, by('org')(l, k))).join(''),
      who: () => ui.who.map((l, k) => chip(k, l, by('who')(l, k), `<i>${ic(WHI[k])}</i>`, `--hc:${AIC[k]}`)).join(''),
      sit: pickJob,
      role: () => Object.entries(cells.reduce((o, b) => (o[b.dataset.role] = (o[b.dataset.role] || 0) + 1, o), {})).sort((a, b) => b[1] - a[1]).map(([l, n]) => chip(l, l.slice(0, 2), n)).join(''),
      inc: () => '',
    };
    const tip = view === 'map' ? ui.hint : (ui.tips[view] || '').replace('N', count((b) => b.dataset.inc));
    $('lg').innerHTML = draw[view]() + (tip ? `<span>${esc(tip)}</span>` : '');
    all('[data-view]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === view));
  };
  /* 手機上，每一段先列「第一次接觸」的幾項，其他收起來；選了一類，就只列那一類。畫面寬的時候不收，樣式在 se-topic.css 的 759px 以下。
     2026-12-29 訪客試讀：連著三個畫面都是名字，八頁有五頁在這裡被關掉 */
  const phone = matchMedia('(max-width: 759px)');
  const packs = all('.br__i, .rm__i, .led__i, .ho__i, .ar__i, .ds__i, .sp__i, .lane__g, .st', box).map((p) => {
    const more = document.createElement('button'); more.type = 'button'; more.className = 'mr'; more.hidden = true; p.append(more);
    return { p, more, its: cells.filter((b) => p.contains(b)), sub: all('.grp, .bay, .ar__s', p), open: false };
  });
  const fold = () => packs.forEach((k) => {
    let keep = k.its.filter((b) => (view === 'map' ? b.dataset.lv === '0' : !b.classList.contains('off')));
    if (view === 'map' && keep.length < 2) keep = k.its.filter((b, n) => keep.includes(b) || n < 2);
    const rest = k.its.length - keep.length, shut = !k.open && rest > 1;
    k.its.forEach((b) => b.classList.toggle('fd', shut && !keep.includes(b)));
    k.sub.forEach((g) => { const its = all('.it', g); g.classList.toggle('fd', its.length ? its.every((b) => b.classList.contains('fd')) : shut); });
    k.more.hidden = !shut; const nms = k.its.filter((b) => !keep.includes(b)).map((b) => esc(b.querySelector('b').textContent)).join('、');
    k.more.innerHTML = view === 'map' ? `<b>這一段還有 ${rest} 項，打開來看</b><small>${nms}</small>` : `<b>這一段其他的 ${rest} 項</b>`;
  });
  const unfold = (k) => { if (k && !k.open) { k.open = true; fold(); } };
  const look = (v, f = '') => { view = v; filt = f; packs.forEach((k) => { k.open = false; }); legend(); paint(); fold(); };

  /* DevOps 跑道：照實際大小畫，五段五色，大小兩張共用 */
  const lap = (sv, th, R, at, e) => {
    if (!sv || !sv.clientWidth) return;
    const b = sv.getBoundingClientRect(), W = b.width, H = b.height, c = th / 2, big = th > 60;
    const path = (n, r) => `M${n} ${H / 2}V${n + r}A${r} ${r} 0 0 1 ${n + r} ${n}H${W - n - r}A${r} ${r} 0 0 1 ${W - n} ${n + r}V${H - n - r}A${r} ${r} 0 0 1 ${W - n - r} ${H - n}H${n + r}A${r} ${r} 0 0 1 ${n} ${H - n - r}Z`;
    const edge = (s) => { const r = box.querySelector(at(s)).getBoundingClientRect(); return [r.left - b.left, r.right - b.left]; };
    const v = H / 2 - c - R, q = Math.PI * R / 2, top = (x) => v + q + x - c - R, side = v + 2 * q + (W - 2 * c - 2 * R), bot = (x) => side + (H - 2 * c - 2 * R) + q + (W - c - R - x), L = 2 * (side + v);
    const g = big ? 20 : 8, cut = [0, top(edge(1)[0] - g), top(edge(2)[0] - g), side + v, bot(edge(4)[1] + (big ? 12 : 18)), L], P = ['#264b9d', '#f9dc88', '#efb52c', '#d08a00', '#121b36'], w = big ? 2 : 1.4;
    sv.setAttribute('viewBox', `0 0 ${W} ${H}`);
    sv.innerHTML = `<rect x="${th}" y="${th}" width="${W - 2 * th}" height="${H - 2 * th}" rx="${R - th / 2}" fill="#fffdf9"/>`
      + P.map((k, i) => `<path d="${path(c, R)}" fill="none" stroke="${k}" stroke-width="${th}" stroke-dasharray="${cut[i + 1] - cut[i]} ${L * 2}" stroke-dashoffset="${-cut[i]}"/>`).join('')
      + `<path d="${path(e, R + c - e)}" fill="none" stroke="#fff" stroke-width="${w}" stroke-dasharray="${w * 6} ${w * 6}" opacity=".75"/><path d="${path(th - e, R - c + e)}" fill="none" stroke="#fff" stroke-width="${w}" stroke-dasharray="${w * 6} ${w * 6}" opacity=".55"/><path class="tp0" d="${path(c, R)}" fill="none"/>`;
    const p = sv.querySelector('.tp0'), k = p.getTotalLength() / L;
    const arrows = cut.slice(1, 5).map((d, i) => { const a = p.getPointAtLength(d * k), z = p.getPointAtLength(d * k + 1), deg = Math.atan2(z.y - a.y, z.x - a.x) * 180 / Math.PI; return `<path d="M-1 ${-th / 2}L${big ? 17 : 9} 0L-1 ${th / 2}Z" transform="translate(${a.x} ${a.y}) rotate(${deg})" fill="${P[i]}"/>`; }).join('');
    const line = [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${i * 13} ${i % 2 * 12}h13v12h-13z" fill="#fff"/><path d="M${i * 13} ${12 - i % 2 * 12}h13v12h-13z" fill="#1c1a17"/>`).join('');
    sv.insertAdjacentHTML('beforeend', `${arrows}<g transform="translate(0 ${H / 2 - 12 * th / 78}) scale(${th / 78})">${line}</g>`);
  };
  const track = () => { lap(box.querySelector('[data-lap="big"]'), 78, 117, (s) => `.dm .ds${s} .ds__h`, 9); lap(box.querySelector('[data-lap="small"]'), 46, 58, (s) => `.gl .ds${s} span`, 5); };

  /* 側邊說明：內容直接複製頁尾那一份 */
  const pn = $('pn'), order = all('.itm').map((d) => d.id);
  const f = (id, name) => { const e = $(id).querySelector(`[data-f="${name}"]`); return e ? e.textContent.trim() : ''; };
  const here = () => location.pathname + location.search;
  let cur = '', back = null;
  const fill = (id) => {
    const d = $(id), n = order.indexOf(id), L = order.length;
    const step = (b, to) => { b.dataset.to = to; b.querySelector('span').textContent = f(to, 't'); };
    cur = id; pn.dataset.seg = d.dataset.seg;
    $('pnI').innerHTML = ic(d.dataset.ic); $('pnAt').textContent = d.dataset.at;
    $('pnT').innerHTML = esc(f(id, 't')) + (f(id, 'en') ? `<small lang="en">${esc(f(id, 'en'))}</small>` : '');
    $('pnB').innerHTML = `<p class="pn__d">${esc(f(id, 'what'))}</p>${d.querySelector('.itm__b').innerHTML}`;
    all('[hidden]', $('pnB')).forEach((e) => { e.hidden = false; }); $('pnB').scrollTop = 0;
    step($('pnP'), order[(n + L - 1) % L]); step($('pnN'), order[(n + 1) % L]);
    cells.forEach((b) => { if (b.dataset.it === id) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    $('pnT').focus({ preventScroll: true });
  };
  const show = (id, from) => {
    if (from) back = from;
    const cell = byId.get(id);
    if (from && from.closest('#mapbox')) { const r = from.getBoundingClientRect(); pn.dataset.side = r.left + r.width / 2 > innerWidth / 2 ? 'l' : 'r'; } else if (!pn.open) pn.dataset.side = 'r';
    if (!pn.open) {
      if (small.matches) { if (!(history.state && history.state.tp)) history.pushState({ tp: 1 }, '', `#${id}`); document.documentElement.classList.add('tp-lock'); pn.showModal(); } else pn.show();
    }
    history.replaceState(history.state, '', `#${id}`);
    fill(id);
    ga('se_topic_item', { item: f(id, 't'), item_from: from && from.closest('[data-panel]') ? from.closest('[data-panel]').dataset.panel : cell === from ? 'map' : 'other' });
  };
  pn.addEventListener('close', () => {
    document.documentElement.classList.remove('tp-lock');
    cells.forEach((b) => b.removeAttribute('aria-current')); cur = '';
    if (history.state && history.state.tp) history.back(); else history.replaceState(null, '', here());
    if (back && back.isConnected) back.focus({ preventScroll: true });
  });
  addEventListener('popstate', () => {
    const id = location.hash.slice(1);
    if (pn.open && !order.includes(id)) pn.close(); else if (!pn.open && order.includes(id)) show(id);
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && pn.open && !small.matches) pn.close(); });
  small.addEventListener('change', () => { if (pn.open) pn.close(); });

  /* 複製成一份交代 */
  const plain = (t) => t.replace(/（(.*)）/, '，$1');
  const note = (ids, sit) => [sit ? `情況：${sit.t}。\n${sit.first}${sit.why}\n` : '', !sit ? '' : ids.length > 1 ? `先做這 ${ids.length} 項，照順序，做完一項附上一項的結果：\n` : '先做這一項，附上結果：\n',
    ...ids.map((id, n) => {
      const g = (k) => f(id, k), en = g('en');
      return `${ids.length > 1 ? `${n + 1}. ` : ''}${plain(g('t'))}${en ? `（${en}）` : ''}\n   這是什麼：${g('what')}\n`
        + (g('s0') ? `   準備：${g('s0')}\n   執行：${g('s1')}\n   交付：${g('s2')}\n` : `   從這裡開始：${g('start')}\n`)
        + `   做完要有：${g('proof')}\n${g('human') ? `   要人把關：${g('human')}\n` : ''}`;
    }), sit && sit.add.length ? `遇到下面的情況，才加做：\n${sit.add.map(([w, its]) => `- ${w}：${its.map((id) => `${plain(f(id, 't'))}（${f(id, 'what').replace(/。$/, '')}）`).join('、')}`).join('\n')}\n` : '', sit ? `做到這裡可以停：${sit.stop}\n` : '', ui.end].filter(Boolean).join('\n');
  const copy = async (text) => { try { await navigator.clipboard.writeText(text); return true; } catch { return false; } };
  const slip = (s) => { const tx = (c) => { const e = s.querySelector(c); return e ? e.textContent.trim() : ''; }; return note(s.dataset.ids.split(','), { t: tx('h4'), first: tx('.slip__f'), why: tx('.slip__w'), stop: tx('.slip__s span'), add: all('[data-add]', s).map((l) => [l.querySelector('span').textContent, l.dataset.add.split(',')]) }); };
  all('.slip details').forEach((d) => d.addEventListener('toggle', () => { d.querySelector('pre').textContent = slip(d.closest('.slip')); }, { once: true }));

  /* 三題練習 */
  let pick = ['n10', 'n40'], ran = false, rare = 1, wip = 3;
  const every = calc.every();
  const drawPick = () => {
    const full = pick.length >= 4;
    $('cntPick').textContent = full ? '已挑 4/4，要換先取消一條' : `已挑 ${pick.length}/4`;
    $('pick').innerHTML = TESTS.map(([k, t, w]) => { const on = pick.includes(k); return `<button type="button" data-pick="${k}" aria-pressed="${on}"${!on && full ? ' disabled' : ''}><b>${t}</b><span>${w}</span></button>`; }).join('');
    $('run').disabled = !full; $('run').textContent = full ? '把程式改壞六次' : `還差 ${4 - pick.length} 條`;
  };
  const drawRes = () => {
    const ts = TESTS.filter((t) => pick.includes(t[0])), hit = new Set(ts.flatMap((t) => good(t[3]).hit));
    const prog = `<ol class="prog">${LINES.map(([t, i], k) => `<li class="${i ? 'in' : ''}${hit.has(k + 1) ? ' hit' : ''}"><span>${t}</span><small>${hit.has(k + 1) ? '走過' : '沒走過'}</small></li>`).join('')}</ol>`;
    $('prog2').innerHTML = ran ? `<h3>報名程式<small>原本的樣子</small></h3>${prog}` : '';
    if (!ran) { $('res').innerHTML = `<h3>報名程式<small>你的測試走過 ${hit.size}/5 行</small></h3>${prog}<p class="ask">每一行都走過，就不會漏掉錯嗎？</p><p class="ask__n">先猜，再挑滿四條試試看。</p>`; return; }
    const rs = BUGS.map(([b, t]) => [t, ts.filter((x) => catches(x, b))]), got = rs.filter((r) => r[1].length).length, full = hit.size === 5, edge = ['n29', 'n30'].every((k) => pick.includes(k));
    const next = [edge ? '' : '剛好在 30 前後的人數', pick.includes('nophone') ? '' : '不該擋卻可能被擋的情況'].filter(Boolean).join('，和');
    $('res').innerHTML = `<h3>結果</h3><div class="nums"><p${full ? ' class="full"' : ''}><b>${hit.size}/5</b>行程式走過</p><p class="${got === 6 ? 'full' : 'low'}"><b>${got}/6</b>個錯抓到</p></div>
      <ul class="mut">${rs.map(([t, by]) => `<li class="${by.length ? 'got' : 'miss'}"><b>${t}</b><em>${by.length ? `抓到了，失敗的是「${by[0][1]}」` : '溜過去了，四條測試都說沒問題'}</em></li>`).join('')}</ul>
      <p class="say">${got === 6 ? '六個都抓到了。你測了 30 的前後兩邊，也測了「不該擋的別擋」。' : full ? `每一行都走過了，還是漏掉 ${6 - got} 個。測試有走到那一行，不代表有檢查到那條規則，所以只看走過幾行會太放心。換幾條再試：${next}。` : `漏掉 ${6 - got} 個。程式還有 ${5 - hit.size} 行沒走過，先補那裡${next ? `，再試${next}` : ''}。`}</p>
      <p class="ask__n">八條挑四條，一共有 ${every.length} 種挑法：${every.filter((e) => e.lines === 5).length} 種會走過每一行，六個錯都抓到的只有 ${every.filter((e) => e.got === 6).length} 種。</p>`;
  };
  const RARE = [[10, '每 10 人有 1 人'], [200, '每 200 人有 1 人'], [5000, '每 5,000 人有 1 人']];
  const drawCana = () => {
    const a = calc.canary(RARE[rare][0]), mw = Math.max(...a.map((x) => x.wait)), mh = Math.max(...a.map((x) => x.hurt));
    $('rare').innerHTML = `<b>這個錯有多常見？</b>${RARE.map(([, l], k) => `<button type="button" data-rare="${k}" aria-pressed="${k === rare}">${l}</button>`).join('')}`;
    $('cana').innerHTML = `<div class="cana__r"><span>先放給</span><span>平均多久才發現</span><span>退回之前，預期影響幾人次</span></div>${a.map((x) => `<div class="cana__r"><p><b>${x.p * 100}%</b>${x.p === 1 ? '<small>一次給所有人</small>' : ''}</p><p class="bar"><small>平均多久才發現</small><i style="width:${Math.max(.5, x.wait / mw * 100)}%"></i><b>${calc.mins(x.wait)}</b></p><p class="bar r"><small>預期影響</small><i style="width:${x.hurt / mh * 100}%"></i><b>約 ${Math.round(x.hurt).toLocaleString('en-US')} 人次</b></p></div>`).join('')}
      <p class="say">${['最在意少影響一些人的話，先放 1%：從大約一千人次降到 15 人次，代價是平均多等 5 分鐘才知道。', '先放 10%，大約晚九分鐘發現，從 55 人次降到 10 人次。放到 1%，平均要等一個多小時才看得出來。', '錯很少見時，只放 1%，平均要等將近兩天警報才會響，影響的人次卻沒有少多少。放了半小時沒響，多半只是還沒遇到，不代表沒有問題；敢不敢放大，要靠別的測試和數字。'][rare]}</p>`;
  };
  const drawGan = () => {
    const { day, end } = calc.plan(wip), C = ['#264b9d', '#8a5d00', '#1c7a55'], avg = end.reduce((a, b) => a + b) / 3;
    $('wipPick').innerHTML = `<b>同時做幾件？</b>${[1, 2, 3].map((k) => `<button type="button" data-wip="${k}" aria-pressed="${k === wip}">${k} 件</button>`).join('')}`;
    $('gan').innerHTML = `<div class="gan__r"><small>第幾天</small>${day.map((_, d) => `<small>${d + 1}</small>`).join('')}</div>${['取消報名', '名額顯示', '線上付款'].map((n, k) => `<div class="gan__r" role="img" aria-label="${n}，第 ${end[k]} 天做完"><b>${n}</b>${day.map((x, d) => `<i class="${x === k ? 'on' : ''}${end[k] === d + 1 ? ' end' : ''}" style="--gc:${C[k]}">${end[k] === d + 1 ? '✓' : ''}</i>`).join('')}</div>`).join('')}
      <div class="nums"><p><b>第 ${Math.min(...end)} 天</b>第一件交得出去</p><p><b>第 ${Number.isInteger(avg) ? avg : avg.toFixed(1)} 天</b>平均在第幾天交出去</p></div><p>${['三種排法，都是第 15 天全部做完。一件一件做，第 5 天就有東西可以給人用，做錯了也早知道。', '第 9 天才有第一件。最後一件，還是第 15 天。', '前 12 天什麼都交不出去，最後三天才一起做完。這還沒算換來換去要重新想「上次做到哪」的時間。'][wip - 1]}</p>`;
  };
  fold();
  if ($('pick')) { drawPick(); drawRes(); }
  if ($('rare')) drawCana();
  if ($('wipPick')) drawGan();

  /* 點擊：畫面重畫後，把鍵盤焦點放回同一顆按鈕 */
  const again = (sel, run) => { run(); const e = document.querySelector(sel); if (e) e.focus({ preventScroll: true }); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('a, button');
    if (!b || !b.closest('.tpc')) return;
    const d = b.dataset;
    if (d.it) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (cur === d.it && b.closest('#mapbox')) pn.close(); else show(d.it, b);
    } else if (d.to) fill(d.to), history.replaceState(history.state, '', `#${cur}`);
    else if ('x' in d) pn.close();
    else if (b.classList.contains('mr')) { const k = packs.find((x) => x.more === b), to = k.its.find((x) => x.classList.contains('fd')); unfold(k); to.focus({ preventScroll: true }); ga('se_topic_view', { view: 'more' }); }
    else if (b.closest('.gl')) { const t = document.querySelector(b.getAttribute('href')); unfold(packs.find((k) => t.contains(k.p)) || packs.find((k) => t.parentElement.contains(k.p))); }
    else if (d.view) { look(d.view, d.view === 'sit' ? '1' : ''); ga('se_topic_view', { view: d.view }); }
    else if (d.filt !== undefined) again(`[data-filt="${CSS.escape(d.filt)}"]`, () => look(view, filt === d.filt ? '' : d.filt));
    else if (d.slipto) { document.querySelector('[data-way="sit"]').click(); document.querySelector(`[data-job="${d.slipto}"]`).click(); $(`job-${d.slipto}`).scrollIntoView(); }
    else if (d.level) { e.preventDefault(); look('lv', d.level); const c = phone.matches && cells.find((x) => x.dataset.lv === d.level); (c ? packs.find((k) => k.its.includes(c)).p.closest('[id^="tp-s"], .ds') : $('map')).scrollIntoView(); ga('se_topic_view', { view: `level_${d.level}` }); }
    else if (d.way) { all('[data-way]').forEach((x) => x.setAttribute('aria-pressed', x === b)); all('.way').forEach((x) => x.classList.toggle('on', x.dataset.panel === d.way)); ga('se_topic_way', { way: d.way }); }
    else if (d.job) {
      e.preventDefault();
      all('[data-job]').forEach((x) => { if (x === b) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
      all('.slip').forEach((x) => x.classList.toggle('on', x.id === `job-${d.job}`));
      if (small.matches) $(`job-${d.job}`).scrollIntoView();
    } else if (d.pick) again(`[data-pick="${d.pick}"]`, () => { pick = pick.includes(d.pick) ? pick.filter((k) => k !== d.pick) : [...pick, d.pick]; ran = false; drawPick(); drawRes(); });
    else if (b.id === 'run') { ran = true; drawRes(); if (small.matches) $('res').scrollIntoView(); ga('se_topic_play', {}); }
    else if (d.rare) { again(`[data-rare="${d.rare}"]`, () => { rare = +d.rare; drawCana(); }); ga('se_topic_play', {}); }
    else if (d.wip) { again(`[data-wip="${d.wip}"]`, () => { wip = +d.wip; drawGan(); }); ga('se_topic_play', {}); }
    else if ('slip' in d) {
      const s = b.closest('.slip'), p = s.querySelector('[role="status"]');
      ga('se_topic_copy', { item: s.querySelector('h4').textContent });
      copy(slip(s)).then((ok) => { p.textContent = ok ? '已複製整張交代單。' : '這個瀏覽器不讓網頁直接複製。下面是全文，點一下就會全選，再自己複製。'; if (!ok) s.querySelector('details').open = true; });
    } else if (d.copy) {
      const s = b.querySelector('span'), text = note([d.copy]);
      ga('se_topic_copy', { item: f(d.copy, 't') });
      copy(text).then((ok) => { s.textContent = ok ? '已複製' : '不能直接複製，請選取下面的文字'; if (!ok && !b.nextElementSibling.matches('pre')) b.insertAdjacentHTML('afterend', `<pre tabindex="0">${esc(text)}</pre>`); });
    }
  });
  document.addEventListener('change', (e) => { if ('sit' in e.target.dataset) { again('[data-sit]', () => look('sit', e.target.value)); ga('se_topic_view', { view: `sit_${filt}` }); } });
  all('.itms [data-copy]').forEach((b) => { b.hidden = false; });
  /* 主題多，手機上切換列要橫著捲：把目前這一個捲到看得見的地方 */
  const now = document.querySelector('.tp [aria-current]'); now.parentElement.scrollLeft = now.offsetLeft - (now.parentElement.clientWidth - now.offsetWidth) / 2;

  /* 「做完要有」的勾選只存在這台裝置 */
  let have = {};
  try { have = JSON.parse(localStorage.getItem('se-topics')) || {}; } catch { /* 沒有就從空的開始 */ }
  all('[data-have]').forEach((c) => {
    c.checked = (have[topic] || []).includes(+c.dataset.have);
    c.addEventListener('change', () => {
      have[topic] = all('[data-have]').filter((x) => x.checked).map((x) => +x.dataset.have);
      try { localStorage.setItem('se-topics', JSON.stringify(have)); } catch { /* 不能存就只在這次有效 */ }
    });
  });

  new ResizeObserver(track).observe(box);
  new IntersectionObserver((es) => box.classList.toggle('still', !es[0].isIntersecting)).observe(box);
  if (document.fonts) document.fonts.ready.then(track);

  /* 網址帶著項目代號進來（例如專欄總表的連結）：捲到全貌圖上的那一項，打開說明。
     要等網頁讀完才把代號放回網址，太早放，瀏覽器會自己再捲到頁尾的那一份 */
  const open = () => {
    if (!order.includes(window.tpHash)) { history.replaceState(history.state, '', `#${window.tpHash}`); return; }
    const cell = byId.get(window.tpHash);
    unfold(packs.find((k) => k.its.includes(cell)));
    cell.scrollIntoView({ block: 'center', behavior: 'instant' });
    show(window.tpHash, cell);
  };
  if (window.tpHash) { if (document.readyState === 'complete') open(); else document.addEventListener('DOMContentLoaded', () => setTimeout(open), { once: true }); }
};
if (typeof document !== 'undefined') start();
