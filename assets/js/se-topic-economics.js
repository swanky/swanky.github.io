// 主題頁「軟體工程經濟學」：上半部先猜再看的八題，和練習「兩家雲端，用到多少才划算」。
// 題目的文字都在 _data/se_topics/economics.yml；收據上的數字由下面的算式算出來，tests/se-topic-economics.test.mjs 會核對兩邊一致。

/* 六張收據的算法。數字全部是設的，為了好算 */
export const lemon = (cups, { price = 30, cost = 12, rent = 900 } = {}) => ({ sold: cups * price, mat: cups * cost, rent, net: cups * (price - cost) - rent, even: rent / (price - cost) });
export const ask = (times, { fee = 99, each = 0.5 } = {}) => ({ fee, out: times * each, net: fee - times * each, even: fee / each });
export const sale = (tenths, { price = 100, cost = 40, base = 10 } = {}) => { const now = price * tenths / 10, win = now - cost, goal = base * (price - cost); return { now, cost, win, goal, base, need: goal / win }; };
export const cat = (years, { food = 800, litter = 300, vet = 3000 } = {}) => { const a = food * 12 * years, b = litter * 12 * years, c = vet * years; return { food: a, litter: b, vet: c, sum: a + b + c }; };
export const film = (price) => ({ stay: { price, minutes: 90 }, go: { price, minutes: 0 } });
export const later = (rate, { now = 10000, then = 10500 } = {}) => { const y = [0, 1, 2, 3].map((k) => Math.round(now * (1 + rate / 100) ** k)); return { y, then, gap: y[3] - then }; };
/* 練習：月費加上用量。even＝用到幾萬次，兩家一樣貴；單價沒有比較便宜，就永遠不會打平 */
export const cloud = (use, { fix, per }) => fix + per * use;
export const even = (a, b) => (a.per > b.per ? Math.max(0, (b.fix - a.fix) / (a.per - b.per)) : null);

const num = (n) => n.toLocaleString('en-US');
const cut = (n) => (n ? `−${num(n)}` : '0');
/* 收據：at＝可以改的那個數字有哪幾檔，is＝題目用的那一檔。make 回傳 h 標題、l 每一行［名稱, 小字, 金額］、t 合計、s 印章、c 印章和合計的顏色、w 改數字以後的那句話 */
export const BILLS = {
  lemon: { at: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], is: 40, unit: (n) => `${n} 杯`, make: (n) => {
    const r = lemon(n), c = r.net < 0 ? 'bad' : r.net ? 'ok' : 'even';
    return { h: '檸檬水攤，擺一天', l: [['賣出去', `30 元 × ${n} 杯`, num(r.sold)], ['材料', `12 元 × ${n} 杯`, cut(r.mat)], ['租金', '不管賣幾杯都要付', cut(r.rent)]], t: [r.net < 0 ? '今天賠' : r.net ? '今天賺' : '不賺不賠', `${num(Math.abs(r.net))} 元`], s: { bad: '賠', ok: '賺', even: '打平' }[c], c, w: n < r.even ? `再賣 ${r.even - n} 杯才打平。` : n > r.even ? '過了 50 杯，每多賣一杯就多賺 18 元。' : '剛好打平：50 杯。' };
  } },
  ask: { at: [0, 50, 100, 150, 198, 250, 300, 350, 400, 500], is: 300, unit: (n) => `${n} 次`, make: (n) => {
    const r = ask(n), c = r.net < 0 ? 'bad' : r.net ? 'ok' : 'even';
    return { h: '一位客人，一個月', l: [['月費', '客人付給你', num(r.fee)], ['AI 的帳單', `0.5 元 × ${n} 次`, cut(r.out)]], t: [r.net < 0 ? '這位客人，賠' : r.net ? '這位客人，賺' : '不賺不賠', `${num(Math.abs(r.net))} 元`], s: { bad: '賠', ok: '賺', even: '打平' }[c], c, w: n < r.even ? `他再問 ${r.even - n} 次，99 元就用光了。` : n > r.even ? '過了 198 次，他每多問一次，你就再賠 0.5 元。' : '剛好打平：198 次。' };
  } },
  sale: { at: [9, 8, 7, 6], is: 8, unit: (n) => `${'六七八九'[n - 6]}折`, make: (n) => {
    const r = sale(n), z = '六七八九'[n - 6], more = { 9: '多兩成', 8: '多一半', 7: '多一倍', 6: '多兩倍' }[n];
    return { h: `打${z}折，要賣幾件`, l: [['原來賺的', '賺 60 元 × 10 件', num(r.goal)], ['現在賣', `100 元打${z}折`, num(r.now)], ['成本', '一件，沒有變', cut(r.cost)], ['現在一件賺', '', num(r.win)]], t: ['要賣', `${num(r.need)} 件`], s: more, c: 'bad', w: `600 ÷ ${r.win}＝${r.need} 件，比原來的 10 件${more}。` };
  } },
  cat: { at: [1, 2, 3, 5, 10, 15], is: 1, unit: (n) => `${n} 年`, make: (n) => {
    const r = cat(n);
    return { h: `養一隻貓，${n} 年`, l: [['領養', '朋友送的', '0'], ['飼料', `800 元 × ${n * 12} 個月`, num(r.food)], ['貓砂', `300 元 × ${n * 12} 個月`, num(r.litter)], ['看醫生', `3,000 元 × ${n} 年`, num(r.vet)]], t: ['一共要花', `${num(r.sum)} 元`], s: '免費？', c: 'bad', w: n === 1 ? '這只是第一年。' : `平均一個月 ${num(r.sum / n / 12)} 元，每個月都要付。` };
  } },
  film: { at: [100, 300, 500, 1000, 3000], is: 300, unit: (n) => `${num(n)} 元`, make: (n) => {
    const r = film(n);
    return { h: '兩種選擇，排在一起', two: ['留下來', '現在走'], l: [['票錢', '', [num(r.stay.price), num(r.go.price)], 'cut'], ['接下來', '', [`${r.stay.minutes} 分鐘`, `${r.go.minutes} 分鐘`]]], t: ['只差在', `${r.stay.minutes - r.go.minutes} 分鐘`], s: '票錢劃掉', c: 'bad', w: n === 300 ? '兩邊都是 300 元，劃掉。' : `就算票價是 ${num(n)} 元，兩邊還是一樣，照樣劃掉。` };
  } },
  later: { at: [1, 2, 3], is: 2, unit: (n) => `${n}%`, make: (n) => {
    const r = later(n), up = r.gap > 0;
    return { h: '今天拿 10,000 元，存起來', l: [['1 年後', `多 ${n}%`, num(r.y[1])], ['2 年後', `再多 ${n}%`, num(r.y[2])], ['3 年後', `再多 ${n}%`, num(r.y[3])], ['三年後才拿', '不能先存', num(r.then)]], t: [up ? '今天拿，多' : '等三年，多', `${num(Math.abs(r.gap))} 元`], s: up ? '今天拿' : '等三年', c: up ? 'ok' : 'bad', w: n === 1 ? '利息只有 1%，存三年還不到 10,500 元，等三年比較多。' : n === 2 ? '存三年，比 10,500 元多一點點。' : '利息越高，越該今天先拿。' };
  } },
};

/* ── 畫面 ── */
const start = () => {
  const $ = (id) => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const ga = (more) => { if (window.gtag) window.gtag('event', 'se_topic_play', { topic: 'economics', ...more }); };
  const narrow = matchMedia('(max-width: 1239px)'), phone = matchMedia('(max-width: 759px)');
  const T = JSON.parse($('tries').textContent), C = JSON.parse($('cells').textContent), EV = ['還在猜', '一半', '有證據'];
  const shop = document.querySelector('.shop'), gt = document.querySelector('.gt'), rc = document.querySelector('.rc');
  const seen = new Map(), turn = Object.fromEntries(Object.entries(BILLS).map(([k, b]) => [k, b.at.indexOf(b.is)]));
  let now = T[0].id, look = 'proof', cell = 3;

  /* 手機：店面縮小，點一格才看裡面寫什麼 */
  const drawCell = () => {
    const c = C[cell], open = seen.has('nine');
    all('[data-cell]').forEach((b) => b.setAttribute('aria-pressed', +b.dataset.cell === cell));
    $('cell').innerHTML = `<b>${esc(c.n)}<small>${esc(c.q)}</small></b><span>${esc(c.f)}</span>${open ? `<span class="e${c.e}"><em>${EV[c.e]}</em>${esc(c.w)}</span>` : ''}`;
  };
  const drawShop = () => {
    const open = seen.has('nine'), v = open ? look : 'fill';
    shop.dataset.look = v; $('looks').hidden = !open;
    all('[data-look2]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.look2 === v));
    $('legend').textContent = !open ? '九格都填了，燈全部亮著。' : v === 'fill' ? '填滿的樣子：每一格都有字，看起來什麼都有了。' : '燈亮著，是拿得出證據。只亮一半，是走過一部分。沒亮，是還在猜。';
    drawCell();
  };
  /* 三道關卡：桌機的人自己走過去（樣式裡的 left），手機是上下排，把人換到那一關旁邊 */
  const drawGap = (open) => { const v = all('.gt__v', gt), m = gt.querySelector('.gt__m'), to = v[phone.matches && open ? v.length - 1 : 0]; if (m.parentElement !== to) to.prepend(m); gt.dataset.open = open; };
  /* 收據從下面的機器一點一點印上來 */
  const drawBill = (fresh) => {
    const B = BILLS[now], open = seen.has(now), n = B.at[turn[now]], b = B.make(n), box = document.querySelector('.bil__s');
    all('[data-sc]', box).forEach((s) => { s.toggleAttribute('hidden', s.dataset.sc !== now); s.classList.toggle('open', open); });
    const sc = box.querySelector(`[data-sc="${now}"]`), put = (s, t) => { const e = sc.querySelector(s); if (e) e.textContent = t; };
    if (now === 'sale') { put('.dyn-p', `${sale(n).now} 元`); put('.dyn-b', B.unit(n)); }
    if (now === 'film') put('.dyn-p', B.unit(n));
    if (now === 'later') all('.dyn-y', sc).forEach((e, k) => { e.textContent = k && !open ? '？' : num(later(n).y[k]); });
    rc.dataset.open = open; $('bill').classList.toggle('two', !!b.two);
    $('bill').innerHTML = `<p class="rc__h">${open ? b.h : B.make(B.is).h}</p>` + (!open ? '<p class="rc__w">猜完，印給你看</p>' : `${b.two ? `<p class="rc__l rc__l--h"><span></span>${b.two.map((x) => `<b>${x}</b>`).join('')}</p>` : ''}${b.l.map(([a, s, v, k]) => `<p class="rc__l${k ? ` ${k}` : ''}"><span>${a}${s ? `<small>${s}</small>` : ''}</span>${[].concat(v).map((x) => `<b>${x}</b>`).join('')}</p>`).join('')}<p class="rc__t ${b.c}"><span>${b.t[0]}</span><b>${b.t[1]}</b></p><i class="rc__s ${b.c}" aria-hidden="true">${b.s}</i>`);
    $('bill').classList.toggle('prt', !!fresh);
    $('knob').hidden = !open;
    if (open) { $('knT').textContent = `換個數字：${T.find((x) => x.id === now).knob}`; $('knV').textContent = B.unit(n); $('knS').textContent = b.w; all('[data-turn]').forEach((x) => { x.disabled = !(turn[now] + +x.dataset.turn in B.at); }); }
  };
  const draw = (fresh) => {
    const c = T.find((x) => x.id === now), open = seen.has(now), mine = seen.get(now), left = T.find((x) => !seen.has(x.id)), kind = c.knob ? 'bill' : now;
    $('ask').textContent = c.q;
    $('opts').innerHTML = c.o.map((o, i) => `<button type="button" data-guess="${i}"${open ? ` disabled class="${i === c.a ? 'yes' : i === mine ? 'no' : ''}"` : ''}>${esc(o)}${open && i === mine ? '<small>你猜的</small>' : ''}</button>`).join('');
    all('[data-stage]').forEach((x) => { x.hidden = x.dataset.stage !== kind; });
    if (kind === 'nine') drawShop(); else if (kind === 'gap') drawGap(open); else drawBill(fresh);
    $('big').hidden = !open; $('big').firstElementChild.textContent = c.n; $('big').lastElementChild.textContent = c.u;
    $('say').textContent = !open ? '先選一個答案，再看為什麼。' : (mine === c.a ? '猜對了。' : `你猜「${c.o[mine]}」，答案是「${c.o[c.a]}」。`) + c.say;
    $('more').hidden = !open; $('how').hidden = !open; if (!open) $('how').open = false;
    const nx = $('nextTry'), to = c.it.slice(2); nx.textContent = left ? `下一題：${left.t}` : '猜完了，去看這間店的五個地方'; nx.dataset.next = left ? left.id : 'end';
    $('toIt').href = `#${to}`; $('toIt').dataset.it = to; $('toIt').textContent = `這一題講的是「${document.querySelector(`.it[data-it="${to}"] b`).textContent}」`;
    $('how').querySelector('div').innerHTML = `<p>${esc(c.how)}</p>${(c.src || []).map((s) => `<p><a href="${esc(s.u)}">${esc(s.t)}</a></p>`).join('')}`;
    all('[data-try]').forEach((b) => { const id = b.dataset.try, m = seen.get(id); b.setAttribute('aria-pressed', id === now); b.firstElementChild.className = m === undefined ? '' : m === T.find((x) => x.id === id).a ? 'yes' : 'no'; });
    const ok = [...seen].filter(([id, m]) => T.find((x) => x.id === id).a === m).length;
    $('score').textContent = !seen.size ? '一共八題，從第一題開始。' : seen.size < T.length ? `猜了 ${seen.size} 題，對 ${ok} 題。` : `八題對 ${ok} 題。亂猜的話，平均對不到三題。`;
  };
  const go = (id) => { now = id; draw(); if (narrow.matches) $('ask').scrollIntoView(); };
  draw();

  /* 練習：兩家雲端，用到多少才划算。use 的單位是一萬次 */
  const A = { fix: 100, per: 80 }, B = { fix: 900, per: 30 }, LIM = { 'a.fix': [0, 500, 50], 'a.per': [40, 120, 10], 'b.fix': [500, 1500, 100], 'b.per': [10, 60, 10] };
  let use = 10, bet = '';
  const val = (k) => (k[0] === 'a' ? A : B)[k.slice(2)];
  const drawForm = () => {
    const stp = (k, t, u) => { const [lo, hi, by] = LIM[k], v = val(k); return `<div class="stp"><span>${t}</span><div><button type="button" data-fee="${k}|${-by}" aria-label="${t}，少一點"${v <= lo ? ' disabled' : ''}>−</button><output><b>${num(v)}</b> ${u}</output><button type="button" data-fee="${k}|${by}" aria-label="${t}，多一點"${v >= hi ? ' disabled' : ''}>＋</button></div></div>`; };
    $('clForm').innerHTML = !bet ? `<h3>先猜</h3><p class="ask">網站一個月被打開 10 萬次，選哪一家比較省？</p><ul class="cl__p"><li><b>甲</b>月費 100 元，每一萬次再收 80 元</li><li><b>乙</b>月費 900 元，每一萬次再收 30 元</li></ul><div class="cl__g"><button type="button" data-bet="a">甲比較省</button><button type="button" data-bet="b">乙比較省</button></div>`
      : `<h3>改改看</h3><div class="cl__u"><label for="clUse">一個月被打開<b id="clUseV">${use} 萬次</b></label><input type="range" id="clUse" min="0" max="40" step="1" value="${use}"></div><h4 class="cl__a">甲家</h4>${stp('a.fix', '月費', '元')}${stp('a.per', '每一萬次', '元')}<h4 class="cl__b">乙家</h4>${stp('b.fix', '月費', '元')}${stp('b.per', '每一萬次', '元')}`;
  };
  const drawRes = () => {
    if (!bet) { $('clRes').innerHTML = '<h3>兩條線，畫給你看</h3><p class="ask__n">猜好以後，這裡會畫出兩家的帳單，看它們在哪裡交叉。</p>'; return; }
    const a = cloud(use, A), b = cloud(use, B), e = even(A, B), top = Math.max(cloud(40, A), cloud(40, B)), X = (u) => 46 + u * 7.4, Y = (m) => 208 - m / top * 178;
    const line = (p, c) => `<path class="${c}" d="M${X(0)} ${Y(p.fix).toFixed(1)}L${X(40)} ${Y(cloud(40, p)).toFixed(1)}"/>`, inside = e !== null && e > 0 && e <= 40;
    const tip = (p, t, c) => `<text class="${c}" x="${X(40) + 8}" y="${(Y(cloud(40, p)) + 6).toFixed(1)}">${t}</text>`;
    const nice = (x) => (Number.isInteger(x) ? x : x.toFixed(1)), who = a === b ? '兩家一樣' : a < b ? '甲比較省' : '乙比較省';
    const say = e === null ? '甲的月費和每一萬次，都沒有比乙貴。不管用多少，選甲都不會吃虧。'
      : e === 0 ? '兩家月費一樣，乙的每一萬次比較便宜。只要有人來看，就是乙比較省。' : inside ? `用到 ${nice(e)} 萬次，兩家一樣貴。用得比這個少，選甲；比這個多，選乙。` : `要用到 ${nice(e)} 萬次才打平，已經超出這張圖。`;
    $('clRes').innerHTML = `<h3>${use} 萬次：${who}</h3><svg class="cl" viewBox="0 0 380 250" role="img" aria-label="橫的是用量，直的是帳單。${say}"><path class="ax" d="M46 24v184h304"/>${[0, 10, 20, 30, 40].map((u) => `<path class="tk" d="M${X(u)} 208v6"/><text x="${X(u)}" y="231" text-anchor="middle">${u}</text>`).join('')}<text x="378" y="248" text-anchor="end">萬次</text><text x="4" y="16">帳單（元）</text>
      ${inside ? `<path class="ev" d="M${X(e).toFixed(1)} 208V${Y(cloud(e, A)).toFixed(1)}"/>` : ''}<path class="us" d="M${X(use).toFixed(1)} 208V24"/>${line(A, 'a')}${line(B, 'b')}${tip(A, '甲', 'a')}${tip(B, '乙', 'b')}${inside ? `<circle class="ec" cx="${X(e).toFixed(1)}" cy="${Y(cloud(e, A)).toFixed(1)}" r="8"/>` : ''}<circle class="a" cx="${X(use).toFixed(1)}" cy="${Y(a).toFixed(1)}" r="6"/><circle class="b" cx="${X(use).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="6"/></svg>
      <div class="cl__n"><p class="cl__a"><b>${num(a)} 元</b>甲：${num(A.fix)}＋${A.per} × ${use}</p><p class="cl__b"><b>${num(b)} 元</b>乙：${num(B.fix)}＋${B.per} × ${use}</p></div><p class="say">${bet === 'first-ok' ? '猜對了。' : bet === 'first-no' ? '答案是甲：乙的月費要先付 900 元，用得不夠多，賺不回來。' : ''}${say}</p>`;
  };
  drawForm(); drawRes();
  document.addEventListener('input', (e) => { if (e.target.id !== 'clUse') return; use = +e.target.value; bet = 'own'; $('clUseV').textContent = `${use} 萬次`; drawRes(); });

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'), d = b && b.dataset;
    if (!d) return;
    if (d.try) { go(d.try); ga({ item: now }); }
    else if (d.guess) { seen.set(now, +d.guess); look = 'proof'; draw(true); $('say').focus({ preventScroll: true }); ga({ item: now, guess: T.find((x) => x.id === now).a === +d.guess ? 'right' : 'wrong' }); }
    else if (d.next === 'end') document.querySelector('.sp').scrollIntoView();
    else if (d.next) { go(d.next); document.querySelector('[data-guess]').focus({ preventScroll: true }); }
    else if (d.look2) { look = d.look2; drawShop(); }
    else if (d.cell) { cell = +d.cell; drawCell(); }
    else if (d.turn) { turn[now] += +d.turn; drawBill(); }
    else if (d.bet) { bet = d.bet === 'a' ? 'first-ok' : 'first-no'; drawForm(); drawRes(); $('clUse').focus({ preventScroll: true }); if (narrow.matches) $('clRes').scrollIntoView(); ga({ item: 'cloud', guess: d.bet === 'a' ? 'right' : 'wrong' }); }
    else if (d.fee) { const [k, by] = d.fee.split('|'); (k[0] === 'a' ? A : B)[k.slice(2)] += +by; bet = 'own'; drawForm(); drawRes(); const s = `[data-fee="${d.fee}"]`, f = document.querySelector(`${s}:not(:disabled)`) || document.querySelector(`[data-fee^="${k}|"]:not(:disabled)`); f.focus({ preventScroll: true }); }
  });
};
if (typeof document !== 'undefined') start();
