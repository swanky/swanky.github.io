// 主題頁「資料一致性」：上半部把九件事的每一種先後都跑一遍，練習是「哪一道保護擋得住」。
// 每個角色是一支小程式，用 yield 切成一步一步：兩個 yield 中間一次做完，別人插不進來；走到 yield，接下來輪到誰都有可能。
// explore() 把每一種先後都走完，再看結果對不對。tests/se-topic-consistency.test.mjs 核對種數。

/* yield pick('甲', '乙')：這裡有幾種可能，每一種都走一次 */
export const pick = (...names) => ({ pick: names });

/* 照 plan 走一遍。plan 是每一個岔路選第幾條，沒寫到的都選第一條 */
const walk = (c, plan) => {
  const s = c.start(), who = c.who(s).map(([name, it]) => ({ name, it, done: false })), log = [], forks = [];
  const fork = (n) => { forks.push(n); return plan[forks.length - 1] ?? 0; };
  for (;;) {
    const can = who.filter((w) => !w.done && (!c.can || c.can(s, w.name, log)));
    if (!can.length) break;
    const w = can.length > 1 ? can[fork(can.length)] : can[0];
    let r = w.it.next();
    while (r.value && r.value.pick) r = w.it.next(fork(r.value.pick.length));
    if (r.done) w.done = true; else log.push({ who: w.name, text: r.value, see: c.see(s) });
  }
  const ok = !!c.ok(s, log);
  return { log, forks, ok, end: c.end(s, ok, log) };
};
/* 所有的先後，走法一樣的只留一種 */
export const explore = (c) => {
  const seen = new Map(), stack = [[]];
  while (stack.length) {
    const plan = stack.pop(), { forks, ...r } = walk(c, plan), key = r.log.map((x) => x.who + x.text).join('|');
    for (let i = forks.length - 1; i >= plan.length; i--) for (let k = forks[i] - 1; k; k--) stack.push([...plan, ...Array(i - plan.length).fill(0), k]);
    if (!seen.has(key)) seen.set(key, r);
  }
  const names = c.who(c.start()).map(([n]) => n), key = (r) => r.log.map((x) => names.indexOf(x.who)).join('');
  return [...seen.values()].sort((x, y) => (key(x) < key(y) ? -1 : key(x) > key(y) ? 1 : 0));
};
/* 一開始先看哪一種：寫了 go 的，找走法裡有那幾個字的；沒寫的，先看第一個出錯的 */
export const lead = (c, runs) => Math.max(0, runs.findIndex((r) => (c.go ? r.log.map((x) => x.text).join('→').includes(c.go) : !r.ok)));
export const count = (runs) => ({ all: runs.length, bad: runs.filter((r) => !r.ok).length });

/* ── 九件事：a 照一般的寫法，b 加了保護 ── */
const pair = (names, f) => (s) => names.map((n, i) => [n, f(s, n, i)]);
const seats = { start: () => ({ left: 1, list: 29 }), see: (s) => `剩 ${s.left} 位`, ok: (s) => s.list <= 30, end: (s, ok) => (ok ? `名單 ${s.list} 人，剛好坐滿` : `名單 ${s.list} 人，椅子只有 30 張`) };
const press = { start: () => ({ list: 0, paid: 0, no: false }), see: (s) => `${s.list} 筆，${s.paid.toLocaleString('en-US')} 元`, ok: (s) => s.list === 1 && s.paid === 500, end: (s, ok) => (ok ? '報名一筆，收一次錢' : `報了 ${s.list} 次，收了 ${s.paid.toLocaleString('en-US')} 元`) };
const crash = { start: () => ({ note: '', paid: 0, list: 0, mail: 0, down: false }), see: (s) => `錢${s.paid ? '✓' : '–'} 名單${s.list ? '✓' : '–'} 信${s.mail ? '✓' : '–'}`, end: (s, ok) => (!ok ? (s.list ? '人在名單上，信永遠不會寄' : '錢收了，名單上沒有她') : s.paid ? '錢、名單、信，都齊了' : '什麼都還沒做，請她再報一次') };
const bill = { start: () => ({ paid: 0 }), see: (s) => `收了 ${s.paid.toLocaleString('en-US')} 元`, ok: (s) => s.paid === 500, end: (s, ok) => (ok ? '剛好扣一次' : '同一筆扣了兩次') };
const page = { ok: (s) => s.place === '新地點' && s.time === '新時間', end: (s, ok) => (ok ? '兩個人改的都在' : `${s.place === '舊地點' ? '小美改的地點' : '阿明改的時間'}不見了`) };
const EDITS = [['小美', '地點', 'place', '新地點'], ['阿明', '時間', 'time', '新時間']];
const copy = { start: () => ({ main: '有她', r: ['有她', '有她'], saw: '' }), see: (s) => (s.r.join() === '有她,有她' ? '她還在副本一、二' : s.r[0] === '有她' ? '她還在副本一' : s.r[1] === '有她' ? '她還在副本二' : '三份都沒有她'), ok: (s) => s.saw === '沒有她', end: (s, ok) => (ok ? '她看到自己取消了' : '她看到自己還在名單上'), can: (s, n) => n === '小美' || s.main === '沒有她' };
const copier = (s, i) => (function* () { s.r[i] = s.main; yield '把主要的抄過來'; })();
const news = { start: () => ({ now: '還沒收到', v: 0 }), see: (s) => s.now, ok: (s) => s.now === '取消了', end: (s, ok) => (ok ? '報到處知道她不來了' : `報到處還以為她${s.now === '報了早場' ? '會來早場' : '會來晚場'}`) };
const NEWS = ['報了早場', '改成晚場', '取消了'], NO = ['第 1 則', '第 2 則', '第 3 則'];
const move = { start: () => ({ am: 1, pm: 0, n: 0 }), see: (s) => (s.am ? '她在早場' : s.pm ? '她在晚場' : '兩場都沒有她'), ok: (s) => s.n === 1, end: (s) => `報表上，她算 ${s.n} 次` };
const HALL = { am: '早場', pm: '晚場' };
const lock = { start: () => ({ am: '', pm: '' }), see: (s) => ['am', 'pm'].map((k) => `${HALL[k]}：${s[k] || '沒有人'}`).join('｜'), ok: (s, log) => log.filter((x) => x.text.startsWith('換好')).length === 2, end: (s, ok) => (ok ? '兩個人都換好了' : '互相等，誰也換不了') };
/* 每個人照自己的順序上鎖；下一個要鎖的還在別人手上，就輪不到他 */
const swap = (orders) => ({ ...lock,
  can: (s, n, log) => { const next = orders[n][log.filter((x) => x.who === n).length]; return !next || !s[next]; },
  who: (s) => Object.entries(orders).map(([n, o]) => [n, (function* () { for (const k of o) { s[k] = n; yield `鎖住${HALL[k]}`; } for (const k of o) s[k] = ''; yield '換好，兩個都放開'; })()]) });

export const CASES = {
  last: {
    a: { ...seats, who: (s) => pair(['小美', '阿明'], function* () { const saw = s.left; yield `看：還剩 ${saw} 位`; if (saw > 0) { s.left--; s.list++; yield '寫進名單'; } else yield '說額滿了'; })(s) },
    b: { ...seats, who: (s) => pair(['小美', '阿明'], function* () { if (s.left > 0) { s.left--; s.list++; yield '有位子才扣，搶到了'; } else yield '沒有位子，說額滿了'; })(s) },
  },
  twice: {
    a: { ...press, who: (s) => pair(['第一次按', '第二次按'], function* () { s.list++; yield '寫進名單'; s.paid += 500; yield '扣 500 元'; })(s) },
    b: { ...press, who: (s) => pair(['第一次按', '第二次按'], function* () { if (s.no) { yield '這個單號有了，不再做'; return; } s.no = true; s.list++; yield '記下單號，寫進名單'; s.paid += 500; yield '扣 500 元'; })(s) },
  },
  crash: {
    a: { ...crash, go: '扣 500 元→機器當掉', ok: (s) => (s.paid ? s.list && s.mail : !s.list), can: (s, n) => n === '當機' || !s.down,
      who: (s) => [['報名程式', (function* () { s.paid = 500; yield '扣 500 元'; s.list = 1; yield '寫進名單'; s.mail = 1; yield '寄確認信'; })()], ['當機', (function* () { s.down = true; yield '機器當掉'; })()]] },
    b: { ...crash, go: '扣過了', see: (s) => `${{ '': '還沒記', 好了: '劃掉了' }[s.note] ?? `記著：${s.note}`}｜${crash.see(s)}`, ok: (s) => (s.note ? s.paid && s.list && s.mail : !s.paid && !s.list), can: (s, n) => (n === '補做' ? s.down : !s.down),
      who: (s) => [['報名程式', (function* () { s.note = '處理中'; yield '先記一筆「處理中」'; s.paid = 500; yield '扣 500 元，帶著單號'; s.list = 1; s.note = '待寄信'; yield '名單和待寄的信，一起存'; s.mail = 1; s.note = '好了'; yield '寄確認信，劃掉'; })()],
        ['當機', (function* () { s.down = true; yield '機器當掉'; })()],
        ['補做', (function* () {
          if (s.note === '' || s.note === '好了') { yield s.note ? '都劃掉了，不用補' : '沒有做到一半的'; return; }
          if (s.note === '處理中') { const had = s.paid; s.paid = 500; yield had ? '用單號問銀行：扣過了' : '問銀行：還沒扣，用同一個單號補扣'; s.list = 1; s.note = '待寄信'; yield '補寫名單和待寄的信'; }
          s.mail = 1; s.note = '好了'; yield '補寄確認信，劃掉';
        })()]] },
  },
  silent: {
    a: { ...bill, who: (s) => [['報名程式', (function* () { const r = yield pick('順利', '去的路上斷了', '回來的路上斷了'); if (r !== 1) s.paid += 500; yield ['送出扣款，銀行說好', '送出扣款，沒送到，沒有回音', '送出扣款，送到了，回音不見'][r]; if (r) { s.paid += 500; yield '等不到，再扣一次'; } })()]] },
    b: { ...bill, go: '回音不見', who: (s) => [['報名程式', (function* () { const r = yield pick('順利', '去的路上斷了', '回來的路上斷了'); if (r !== 1) s.paid = 500; yield ['帶單號扣款，銀行說好', '帶單號扣款，沒送到，沒有回音', '帶單號扣款，送到了，回音不見'][r]; if (r) { const had = s.paid; s.paid = 500; yield had ? '同一個單號再送：銀行說做過了' : '同一個單號再送：銀行這次才扣'; } })()]] },
  },
  edit: {
    a: { ...page, start: () => ({ place: '舊地點', time: '舊時間' }), see: (s) => `${s.place}，${s.time}`,
      who: (s) => EDITS.map(([n, t, k, v]) => [n, (function* () { const mine = { ...s }; yield '打開來改'; Object.assign(s, mine, { [k]: v }); yield `改好${t}，整張存回去`; })()]) },
    b: { ...page, go: '不給存', start: () => ({ place: '舊地點', time: '舊時間', v: 1 }), see: (s) => `第 ${s.v} 版｜${s.place}，${s.time}`,
      who: (s) => EDITS.map(([n, t, k, v]) => [n, (function* () { for (;;) { const mine = { ...s }; yield `打開第 ${mine.v} 版`; if (s.v === mine.v) { Object.assign(s, mine, { [k]: v, v: mine.v + 1 }); yield `改好${t}，存成第 ${s.v} 版`; return; } yield '有人改過了，不給存'; } })()]) },
  },
  stale: {
    a: { ...copy, who: (s) => [['小美', (function* () { s.main = '沒有她'; yield '按取消，改了主要的那份'; const i = yield pick('副本一', '副本二'); s.saw = s.r[i]; yield `重新整理，問到副本${'一二'[i]}：${s.saw}`; })()], ['副本一', copier(s, 0)], ['副本二', copier(s, 1)]] },
    b: { ...copy, who: (s) => [['小美', (function* () { s.main = '沒有她'; yield '按取消，改了主要的那份'; s.saw = s.main; yield `剛改過，去問主要的那份：${s.saw}`; })()], ['副本一', copier(s, 0)], ['副本二', copier(s, 1)]] },
  },
  late: {
    a: { ...news, who: (s) => pair(NO, function* (s, n, i) { s.now = NEWS[i]; yield `「${NEWS[i]}」，照著改`; })(s) },
    b: { ...news, go: '不理它', see: (s) => (s.v ? `第 ${s.v} 則：${s.now}` : s.now), who: (s) => pair(NO, function* (s, n, i) { if (i + 1 > s.v) { s.v = i + 1; s.now = NEWS[i]; yield `「${NEWS[i]}」，比較新，照著改`; } else yield `「${NEWS[i]}」，比較舊，不理它`; })(s) },
  },
  move: {
    a: { ...move, who: (s) => [['小美', (function* () { s.am = 0; yield '從早場拿掉'; s.pm = 1; yield '加進晚場'; })()], ['報表', (function* () { s.n = s.am; yield `數早場，她算 ${s.am} 次`; const x = s.pm; s.n += x; yield `數晚場，她算 ${x} 次`; })()]] },
    b: { ...move, go: '先拍一張照片→拿掉', who: (s) => [['小美', (function* () { s.am = 0; s.pm = 1; yield '拿掉和加入，一次做完'; })()], ['報表', (function* () { const c = { ...s }; yield '先拍一張照片'; s.n = c.am + c.pm; yield `照片上兩場一起數，她算 ${s.n} 次`; })()]] },
  },
  stuck: { a: swap({ 小美: ['am', 'pm'], 阿明: ['pm', 'am'] }), b: swap({ 小美: ['am', 'pm'], 阿明: ['am', 'pm'] }) },
};

/* ── 練習：五道保護任選，兩件事都擋得住嗎 ── */
const signup = (on, self) => function* (s, n, i) {
  const first = i === 0, no = self ? 'A1' : n;
  if (on.lock) { s.held = n; yield '拿到鎖，別人先等'; }
  if (on.key) { if (s.nos.includes(no)) { s.held = ''; yield '這個單號有了，不再做'; return; } if (!on.atomic) { s.nos.push(no); yield '記下單號'; } }
  if (on.atomic) { if (s.left > 0) { s.left--; s.list++; if (on.key) s.nos.push(no); s.held = ''; yield '有位子才扣，一步做完'; } else { s.held = ''; yield '沒有位子，說額滿了'; } return; }
  let saw = s.left; yield `看：還剩 ${saw} 位`;
  if (on.again && saw > 0) { saw = s.left; yield `再看一次：還剩 ${saw} 位`; }
  if (saw > 0) { s.left--; s.list++; s.held = ''; yield '寫進名單'; } else { s.held = ''; yield '說額滿了'; }
  return first;
};
const guard = (on, self) => ({
  start: () => ({ left: self ? 5 : 1, list: 0, nos: [], held: '' }), see: (s) => `剩 ${s.left} 位`,
  ok: (s) => (self ? s.list === 1 : s.list <= 1), end: (s, ok) => (ok ? '沒事' : self ? `同一個人報了 ${s.list} 次` : `一張椅子，${s.list} 個人`),
  can: (s, n, log) => !on.lock || !s.held || s.held === n || log.some((x) => x.who === n && x.text === '拿到鎖，別人先等'),
  who: pair(self ? ['第一次', '第二次'] : ['小美', '阿明'], signup(on, self)),
});
export const GUARDS = ['again', 'grey', 'atomic', 'key', 'lock'];
/* 回傳兩件事的每一種先後。按鈕變灰只擋得住手太快連按（多一種不會錯的），重新整理和自動重送照樣走原本那幾種 */
export const tryOut = (list) => {
  const on = Object.fromEntries(list.map((k) => [k, true]));
  const two = explore(guard(on, false)), again = explore(guard(on, true));
  return { two, self: on.grey ? [{ log: [{ who: '第一次', text: '按鈕變灰，第二次按不下去', see: '' }], ok: true, end: '沒事' }, ...again] : again };
};

/* ── 畫面 ── */
/* 誰在左邊、誰在右邊；中間是資料。只有一邊的，畫面只排兩欄 */
const LANE = {
  last: [['小美'], ['阿明']], twice: [['第一次按'], ['第二次按']], crash: [['報名程式'], ['當機', '補做']], silent: [['報名程式']], edit: [['小美'], ['阿明']],
  stale: [['小美'], ['副本一', '副本二']], late: [['第 1 則', '第 2 則', '第 3 則']], move: [['小美'], ['報表']], stuck: [['小美'], ['阿明']],
};
const HEAD = { late: '三則通知' };

const start = () => {
  const $ = (id) => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  const ga = (item) => { if (window.gtag) window.gtag('event', 'se_topic_play', { topic: 'consistency', item }); };
  const DATA = JSON.parse($('cases').textContent), box = { a: document.querySelector('[data-side="a"]'), b: document.querySelector('[data-side="b"]') };
  let now = DATA[0].id, runs = {}, at = {};

  /* 一格小圖：一直排是一個角色，一個點是一步，照發生的先後往下走 */
  const mini = (r, names, h, seen) => {
    const w = 11 * (names.length - 1), p = r.log.map((x, i) => [18 + names.indexOf(x.who) * 11 - w / 2, 6 + i * 8]);
    const z = r.ok ? -1 : seen ? r.log.map((x) => x.who).lastIndexOf(seen) : p.length - 1; // 紅叉打在看錯、數錯或寫錯的那一步
    return `<svg viewBox="0 0 36 ${h}" aria-hidden="true"><path d="M${p.map((q) => q.join(' ')).join('L')}"/>${p.map(([x, y], i) => (i === z ? `<path class="x2" d="M${x - 4} ${y - 4}l8 8m0-8l-8 8"/>` : `<circle cx="${x}" cy="${y}" r="3.1"/>`)).join('')}</svg>`;
  };
  const strip = (list, names, chosen, key) => { const h = Math.max(52, 4 + 8 * Math.max(...list.map((r) => r.log.length))), seen = key && { stale: '小美', move: '報表' }[now]; return list.map((r, i) => `<button type="button" class="${r.ok ? 'ok' : 'bad'}" style="--i:${i}"${key ? ` data-run="${key}${i}" aria-pressed="${i === chosen}"` : ' disabled'} aria-label="第 ${i + 1} 種，${r.ok ? '沒有出錯' : '出錯'}">${mini(r, names, h, seen)}</button>`).join(''); };
  const drawLane = (s) => {
    const c = DATA.find((x) => x.id === now), [L, R] = LANE[now], r = runs[s][at[s]], el = box[s].querySelector('.lan');
    el.classList.toggle('one', !R);
    const right = R && R.filter((n) => runs[s].some((x) => x.log.some((l) => l.who === n)));
    let was = CASES[now][s].see(CASES[now][s].start());
    el.innerHTML = `<p class="lan__h" aria-hidden="true"><b class="c0">${HEAD[now] ?? L.join('、')}</b><span>${c.c}</span>${R ? `<b class="c1">${right.join('、')}</b>` : ''}</p>
      <ol>${r.log.map((x, i) => {
    const left = L.includes(x.who), side = left ? L : right, same = x.see === was; was = x.see;
    return `<li class="${left ? 'l c0' : 'r c1'}${x.who === '當機' ? ' boom' : ''}" style="--i:${i}"><p><span class="${side.length > 1 && x.who !== '當機' ? 'lan__n' : 'lan__w'}">${x.who}：</span>${esc(x.text)}</p><em${same ? ' class="same"' : ''}>${x.see.split('｜').map((t) => `<span>${esc(t)}</span>`).join('')}</em></li>`;
  }).join('')}</ol><p class="lan__e ${r.ok ? 'ok' : 'bad'}">${esc(r.end)}</p>`;
    all('[data-run]', box[s]).forEach((b) => b.setAttribute('aria-pressed', b.dataset.run === s + at[s]));
  };
  const draw = () => {
    const c = DATA.find((x) => x.id === now), names = LANE[now].flat();
    for (const s of ['a', 'b']) {
      runs[s] = explore(CASES[now][s]); at[s] = lead(CASES[now][s], runs[s]);
      const n = count(runs[s]), used = names.filter((w) => runs[s].some((r) => r.log.some((l) => l.who === w)));
      box[s].querySelector('[data-h]').textContent = c[s].t;
      box[s].querySelector('.duo__n b').textContent = n.bad;
      box[s].querySelector('[data-p]').textContent = `一共 ${n.all} 種先後`;
      box[s].querySelector('.runs').innerHTML = strip(runs[s], used, at[s], s);
      drawLane(s);
    }
    all('[data-try]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.try === now));
    $('say').textContent = c.say; $('cost').textContent = `代價：${c.cost}`;
    $('diff').querySelector('div').innerHTML = `<section><h4>保護怎麼寫</h4><pre tabindex="0">${esc(c.code)}</pre></section><section><h4>${c.rt}</h4><p>${esc(c.real)}</p><p class="duo__r">${c.src.map((x) => `<a href="${x.u}" target="_blank" rel="noopener">${esc(x.t)}</a>`).join('')}</p></section>`;
  };
  draw();

  /* 練習：你要加哪幾道保護 */
  const NAME = { again: '寫進去以前，再看一次', grey: '按下去，按鈕就變灰', atomic: '看和扣，一步做完', key: '每張單一個號碼', lock: '先拿到鎖，才能動' };
  let on = [], ran = false;
  const row = (list, t, d, names) => { const n = count(list); return `<li class="${n.bad ? 'bad' : 'ok'}"><p><b>${t}</b>${d}</p><strong>${n.bad}<small>種出錯<br>一共 ${n.all} 種</small></strong><div class="runs" aria-hidden="true">${strip(list, names)}</div></li>`; };
  const verdict = (two, self) => {
    const seat = !count(two).bad, twice = !count(self).bad;
    if (!on.length) return '什麼都沒加，兩件事都會出錯。平常自己試不到，是因為試的時候只有一個人，也只按一次。';
    if (seat && twice) return on.length > 2 ? '兩件事都擋住了。不過再試試：拿掉一道，還擋得住嗎？每多一道，就多一個要顧的地方。' : '兩道就夠：一道管「兩個人搶一個」，一道管「一個人來兩次」。這是兩種不同的錯，少哪一道都不行。她要是重新填一張，號碼就換了，那要另外規定「一人一場只能報一次」。';
    if (seat) return `位子不會賣超過了。可是同一個人重送一次，${on.includes('lock') && !on.includes('atomic') ? '鎖放開以後' : '下一次一樣有位子'}，還是會再報一次。`;
    if (twice) return '同一個人不會報兩次了。可是兩個人搶最後一個位子時，單號不一樣，擋不到。';
    if (on.includes('again') && !on.includes('grey')) return '看幾次都一樣。只要「看」和「寫」是分開的兩步，中間就插得進來。';
    if (on.includes('grey')) return '按鈕變灰，只擋得住手太快。重新整理、換一支手機、系統自動重送，都不會經過那顆按鈕。';
    return '還擋不住。看看紅的那幾種，是哪兩步中間被插進來。';
  };
  const table = () => {
    const { two, self } = tryOut(on), seat = !count(two).bad, twice = !count(self).bad, has = on.map((k) => NAME[k]).join('、') || '還沒有';
    return `例外情況表：報名（換成你的那一件事）
打算加的保護：${has}
下面的測法都在測試環境做，不要用真的客人和真的卡。

1. 兩個人同時搶最後一個
   會發生什麼：${seat ? '一個搶到，一個看到「剛剛額滿了」' : '兩個都成功，多賣一個'}
   誰會先發現：＿＿
   怎麼處理：${seat ? '加上去就擋得住。我們的系統測過了沒有：＿＿' : '＿＿'}
   怎麼測：同一秒送出 100 次，數最後有幾筆
2. 同一個人按兩次，或系統自動重送
   會發生什麼：${twice ? '第二次認得出來，只算一次' : '報兩次，扣兩次錢'}
   誰會先發現：＿＿
   怎麼處理：${twice ? '加上去就擋得住。我們的系統測過了沒有：＿＿' : '＿＿'}
   怎麼測：同一張單送兩次，中間各等 0 秒、5 秒、1 天
3. 做到一半當掉
   會發生什麼：＿＿（錢扣了？名單寫了？信寄了？）
   誰會先發現：＿＿
   怎麼處理：＿＿
   怎麼測：在每一步中間關掉程式，重新打開再看
4. 付款沒有回音
   會發生什麼：不知道扣了沒有
   誰會先發現：＿＿
   怎麼處理：用同一個單號去問，問到有答案為止；＿＿ 分鐘後還沒有，就交給＿＿
   怎麼測：讓對方晚 60 秒才回
5. 兩邊的數字不一樣
   以哪一邊為準：＿＿
   每天幾點對一次：＿＿
   對不起來找誰：＿＿`;
  };
  const drawTry = () => {
    all('[data-grd]').forEach((b) => b.setAttribute('aria-pressed', on.includes(b.dataset.grd)));
    $('grdCnt').textContent = on.length ? `加了 ${on.length} 道` : '一道都還沒加';
    if (!ran) { $('grdRes').innerHTML = '<h3>先猜</h3><p class="ask">只加「寫進去以前，再看一次」，搶得過頭的情況會不會不見？</p><p class="ask__n">挑好以後，把每一種先後都跑一遍。</p>'; return; }
    const { two, self } = tryOut(on);
    $('grdRes').innerHTML = `<h3>每一種先後都跑過了</h3><ul class="grd">${row(two, '兩個人，搶最後一個', '小美和阿明同時按', ['小美', '阿明'])}${row(self, '一個人，來了兩次', on.includes('grey') ? '按鈕變灰，也算進重新整理和自動重送' : '連按、重新整理、自動重送', ['第一次', '第二次'])}</ul>
      <p class="say">${verdict(two, self)}</p><div class="cp"><button type="button" id="grdCp">複製「例外情況表」</button><details><summary>先看會複製什麼</summary><pre tabindex="0">${esc(table())}</pre></details></div>`;
  };
  drawTry();

  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button'), d = b && b.dataset;
    if (!d) return;
    if (d.try) { now = d.try; draw(); ga(now); }
    else if (d.run) { at[d.run[0]] = +d.run.slice(1); drawLane(d.run[0]); }
    else if (d.grd) { on = GUARDS.filter((k) => (k === d.grd) !== on.includes(k)); drawTry(); }
    else if (b.id === 'grdGo') { ran = true; drawTry(); if (matchMedia('(max-width: 960px)').matches) $('grdRes').scrollIntoView(); ga('guards'); }
    else if (b.id === 'grdCp') { let ok = true; try { await navigator.clipboard.writeText(table()); } catch { ok = false; } b.textContent = ok ? '已複製' : '這裡複製不了，請打開下面的文字自己選'; ga('guards_copy'); }
  });
};
if (typeof document !== 'undefined') start();
