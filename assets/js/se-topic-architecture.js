/* 架構頁的兩棟房子：同一個報名系統，真的寫成兩版，一樣隔成八間，差在牆放在哪裡。
   每一間是一段程式（文字），改變＝把某幾間換成新的寫法。畫面上「動幾間」就是數這裡換了幾段。
   網頁只顯示這些文字，不執行；真的跑在 tests/se-topic-architecture.test.mjs：
   改之前做不到、改完做得到、少改任何一間就會出事。改這裡的程式之前，先跑那個測試。 */

/* ── 左邊：照功能隔。一個功能一間，從頭做到尾，讀名單、寄信都自己寫一份 ── */
const ROWS = `disk.read('list.csv').split('\\n').filter(Boolean).map((l) => l.split(','))`;
const A = {
  報名: `{
  asks: () => ['姓名', '電話', '信箱'],
  join(f) {
    if (!f.name || !f.mail) return '姓名和信箱要填';
    const rows = ${ROWS};
    if (rows.filter((r) => r[3] === 'ok').length >= 30) return '額滿了';
    disk.append('list.csv', [f.name, f.phone, f.mail, 'ok'].join(',') + '\\n');
    post('https://a-mail.example/send', { to: f.mail, subject: '報名成功', text: f.name + '，位子留好了' });
    return '報名成功';
  },
}`,
  取消: `{
  leave(mail) {
    const rows = ${ROWS};
    const r = rows.find((x) => x[2] === mail && x[3] === 'ok');
    if (!r) return '找不到這筆報名';
    r[3] = 'x';
    disk.write('list.csv', rows.map((x) => x.join(',') + '\\n').join(''));
    post('https://a-mail.example/send', { to: mail, subject: '已取消', text: r[0] + '，位子取消了' });
    return '已取消';
  },
}`,
  查報名: `{
  mine(mail) {
    const rows = ${ROWS};
    const r = rows.find((x) => x[2] === mail && x[3] === 'ok');
    return r ? r[0] + ' ' + r[1] : '找不到這筆報名';
  },
}`,
  剩幾位: `{
  left() {
    const rows = ${ROWS};
    return 30 - rows.filter((r) => r[3] === 'ok').length;
  },
}`,
  前一天提醒: `{
  remind() {
    const rows = ${ROWS};
    for (const r of rows.filter((x) => x[3] === 'ok')) {
      post('https://a-mail.example/send', { to: r[2], subject: '明天見', text: r[0] + '，明天上課' });
    }
  },
}`,
  改期通知: `{
  move(day) {
    const rows = ${ROWS};
    for (const r of rows.filter((x) => x[3] === 'ok')) {
      post('https://a-mail.example/send', { to: r[2], subject: '改期', text: r[0] + '，改到' + day });
    }
  },
}`,
  報到名單: `{
  door() {
    const rows = ${ROWS};
    return rows.filter((x) => x[3] === 'ok').map((r) => r[0] + ' ' + r[1]);
  },
}`,
  主辦人後台: `{
  host() {
    const rows = ${ROWS}.filter((x) => x[3] === 'ok');
    return { list: rows.map((r) => r[0] + ' ' + r[1] + ' ' + r[2]), left: 30 - rows.length };
  },
}`,
};

/* ── 右邊：照會變的事隔。會改的決定，一間關一個 ── */
const B = {
  名單怎麼存: `{
  all: () => disk.read('list.csv').split('\\n').filter(Boolean)
    .map((l) => { const [name, phone, mail, state] = l.split(','); return { name, phone, mail, state }; }),
  going() { return this.all().filter((r) => r.state === 'ok'); },
  add(r) { disk.append('list.csv', [r.name, r.phone, r.mail, 'ok'].join(',') + '\\n'); },
  drop(mail) {
    const rows = this.all();
    rows.find((r) => r.mail === mail && r.state === 'ok').state = 'x';
    disk.write('list.csv', rows.map((r) => [r.name, r.phone, r.mail, r.state].join(',') + '\\n').join(''));
  },
}`,
  名額怎麼算: `{
  left: () => 30 - rooms.名單怎麼存.going().length,
}`,
  信怎麼寄: `{
  send(to, title, text) { post('https://a-mail.example/send', { to, subject: title, text }); },
}`,
  誰看得到什麼: `{
  show: (who, r) => r,
}`,
  報名和取消: `{
  join(f) {
    if (rooms.名額怎麼算.left() <= 0) return '額滿了';
    rooms.名單怎麼存.add(f);
    rooms.信怎麼寄.send(f.mail, '報名成功', f.name + '，位子留好了');
    return '報名成功';
  },
  leave(mail) {
    const r = rooms.名單怎麼存.going().find((x) => x.mail === mail);
    if (!r) return '找不到這筆報名';
    rooms.名單怎麼存.drop(mail);
    rooms.信怎麼寄.send(mail, '已取消', r.name + '，位子取消了');
    return '已取消';
  },
}`,
  提醒和改期: `{
  each(title, tail) {
    for (const r of rooms.名單怎麼存.going()) rooms.信怎麼寄.send(r.mail, title, r.name + tail);
  },
  remind() { this.each('明天見', '，明天上課'); },
  move(day) { this.each('改期', '，改到' + day); },
}`,
  報名者的畫面: `{
  asks: () => ['姓名', '電話', '信箱'],
  join: (f) => (!f.name || !f.mail ? '姓名和信箱要填' : rooms.報名和取消.join(f)),
  leave: (mail) => rooms.報名和取消.leave(mail),
  mine(mail) {
    const r = rooms.名單怎麼存.going().find((x) => x.mail === mail);
    if (!r) return '找不到這筆報名';
    const s = rooms.誰看得到什麼.show('guest', r);
    return s.name + ' ' + s.phone;
  },
  left: () => rooms.名額怎麼算.left(),
}`,
  主辦人的畫面: `{
  see: (who) => rooms.名單怎麼存.going().map((r) => rooms.誰看得到什麼.show(who, r)),
  door() { return this.see('helper').map((r) => r.name + ' ' + r.phone); },
  host() {
    return { list: this.see('host').map((r) => r.name + ' ' + r.phone + ' ' + r.mail), left: rooms.名額怎麼算.left() };
  },
}`,
};
const vendor = (s) => s.replaceAll(`post('https://a-mail.example/send', { to: `, `post('https://b-mail.example/v2/messages', { key: 'K', recipient: `).replaceAll('subject: ', 'title: ').replaceAll('text: ', 'body: ');
const swap = (s, ...p) => p.reduce((t, [a, b]) => { if (!t.includes(a)) throw new Error(`找不到要改的那一行：${a}`); return t.replaceAll(a, b); }, s);
const SELECT = `db.select().map((r) => [r.name, r.phone, r.mail, r.state])`;
const toDb = (s) => swap(s, [ROWS, SELECT]);

/* ── 六個改變：每一個都寫出兩邊真的要改的那幾間 ── */
export const CHANGES = [
  { id: 'mail', t: '換一家寄信廠商',
    a: { 報名: vendor(A.報名), 取消: vendor(A.取消), 前一天提醒: vendor(A.前一天提醒), 改期通知: vendor(A.改期通知) },
    b: { 信怎麼寄: `{
  send(to, title, text) { post('https://b-mail.example/v2/messages', { key: 'K', recipient: to, title, body: text }); },
}` } },
  { id: 'store', t: '名單搬進資料庫',
    a: { ...Object.fromEntries(['查報名', '剩幾位', '前一天提醒', '改期通知', '報到名單', '主辦人後台'].map((k) => [k, toDb(A[k])])),
      報名: swap(toDb(A.報名), [`disk.append('list.csv', [f.name, f.phone, f.mail, 'ok'].join(',') + '\\n')`, `db.insert({ name: f.name, phone: f.phone, mail: f.mail, state: 'ok' })`]),
      取消: swap(toDb(A.取消), [`disk.write('list.csv', rows.map((x) => x.join(',') + '\\n').join(''))`, `db.update(mail, { name: r[0], phone: r[1], mail: r[2], state: 'x' })`]) },
    b: { 名單怎麼存: `{
  all: () => db.select(),
  going() { return this.all().filter((r) => r.state === 'ok'); },
  add(r) { db.insert({ name: r.name, phone: r.phone, mail: r.mail, state: 'ok' }); },
  drop(mail) { db.update(mail, { ...this.going().find((r) => r.mail === mail), state: 'x' }); },
}` } },
  { id: 'seat', t: '留 3 個名額給現場',
    a: { 報名: swap(A.報名, ['>= 30', '>= 27']), 剩幾位: swap(A.剩幾位, ['30 - ', '27 - ']), 主辦人後台: swap(A.主辦人後台, ['30 - ', '27 - ']) },
    b: { 名額怎麼算: swap(B.名額怎麼算, ['30 - ', '27 - ']) } },
  { id: 'phone', t: '完整電話只給主辦人看',
    a: { 查報名: swap(A.查報名, [`' ' + r[1]`, `' ***' + r[1].slice(-3)`]), 報到名單: swap(A.報到名單, [`' ' + r[1]`, `' ***' + r[1].slice(-3)`]) },
    b: { 誰看得到什麼: `{
  show: (who, r) => (who === 'host' ? r : { ...r, phone: '***' + r.phone.slice(-3) }),
}` } },
  { id: 'veg', t: '報名多問一題：吃素嗎',
    a: { 報名: swap(A.報名, [`'信箱']`, `'信箱', '吃素嗎']`], [`f.mail, 'ok']`, `f.mail, 'ok', f.veg ? '素' : '']`]),
      報到名單: swap(A.報到名單, [`r[0] + ' ' + r[1]`, `r[0] + ' ' + r[1] + (r[4] ? ' 素' : '')`]),
      主辦人後台: swap(A.主辦人後台, [`left: 30 - rows.length`, `left: 30 - rows.length, veg: rows.filter((r) => r[4]).length`]) },
    b: { 名單怎麼存: swap(B.名單怎麼存, ['mail, state] =', 'mail, state, veg] ='], ['mail, state };', 'mail, state, veg };'], [`r.mail, 'ok']`, `r.mail, 'ok', r.veg ? '素' : '']`], ['r.mail, r.state]', 'r.mail, r.state, r.veg]']),
      報名者的畫面: swap(B.報名者的畫面, [`'信箱']`, `'信箱', '吃素嗎']`]),
      主辦人的畫面: swap(B.主辦人的畫面, [`r.name + ' ' + r.phone);`, `r.name + ' ' + r.phone + (r.veg ? ' 素' : ''));`], [`left: rooms.名額怎麼算.left() }`, `left: rooms.名額怎麼算.left(), veg: this.see('host').filter((r) => r.veg).length }`]) } },
  { id: 'why', t: '取消時多問原因，寄給主辦人',
    a: { 取消: swap(A.取消, ['leave(mail) {', `leave(mail, why = '沒有寫原因') {`], [`    return '已取消';`, `    post('https://a-mail.example/send', { to: 'host@example.com', subject: '有人取消', text: r[0] + '：' + why });\n    return '已取消';`]) },
    b: { 報名者的畫面: swap(B.報名者的畫面, ['leave: (mail) => rooms.報名和取消.leave(mail)', 'leave: (mail, why) => rooms.報名和取消.leave(mail, why)']),
      報名和取消: swap(B.報名和取消, ['leave(mail) {', `leave(mail, why = '沒有寫原因') {`], [`    return '已取消';`, `    rooms.信怎麼寄.send('host@example.com', '有人取消', r.name + '：' + why);\n    return '已取消';`]) } },
];
export const HOUSES = { a: A, b: B };
/* 每一間歸哪一組人顧；一次改動要約幾組人，照這裡數 */
export const OWNER = {
  a: { 報名: '網站組', 取消: '網站組', 查報名: '網站組', 剩幾位: '網站組', 前一天提醒: '通知組', 改期通知: '通知組', 報到名單: '現場組', 主辦人後台: '現場組' },
  b: { 名單怎麼存: '現場組', 名額怎麼算: '網站組', 信怎麼寄: '通知組', 誰看得到什麼: '現場組', 報名和取消: '網站組', 提醒和改期: '通知組', 報名者的畫面: '網站組', 主辦人的畫面: '現場組' },
};
/* 只是想看懂「報名」怎麼跑，要走過哪幾間，照順序 */
export const READ = { a: ['報名'], b: ['報名者的畫面', '報名和取消', '名額怎麼算', '名單怎麼存', '信怎麼寄'] };

/* ── 計算 ── */
/* 逐行比較，回傳每一行是留著（ ）、拿掉（-）還是新加（+） */
export const diff = (a, b) => {
  const A = a.split('\n'), B = b.split('\n'), L = A.map(() => []).concat([[]]);
  for (let i = A.length; i >= 0; i--) for (let j = B.length; j >= 0; j--) L[i][j] = i === A.length || j === B.length ? 0 : A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = [];
  for (let i = 0, j = 0; i < A.length || j < B.length;) {
    if (i < A.length && j < B.length && A[i] === B[j]) { out.push([' ', A[i]]); i++; j++; } else if (j === B.length || (i < A.length && L[i + 1][j] >= L[i][j + 1])) out.push(['-', A[i++]]); else out.push(['+', B[j++]]);
  }
  return out;
};
/* 練習：一道牆 2 天；有牆，那件事每改一次半天；沒牆，要動的每一間各半天。times＝一年改幾次，是假設 */
export const WALLS = [['mail', '寄信廠商', 1], ['store', '名單放在哪裡', 0], ['seat', '名額怎麼算', 3], ['phone', '電話給誰看', 1]].map(([id, t, times]) => ({ id, t, times, rooms: Object.keys(CHANGES.find((c) => c.id === id).a).length }));
export const bet = (built, years) => {
  const rows = WALLS.map((w) => { const n = w.times * years, on = built.includes(w.id); return { ...w, n, on, days: on ? 2 + n * .5 : n * w.rooms * .5, other: on ? n * w.rooms * .5 : 2 + n * .5 }; });
  return { rows, days: rows.reduce((s, r) => s + r.days, 0) };
};
export const best = (years) => [...Array(16).keys()].map((m) => WALLS.filter((_, i) => m >> i & 1).map((w) => w.id)).map((b) => ({ b, days: bet(b, years).days })).reduce((x, y) => y.days < x.days ? y : x);

/* ── 畫面 ── */
const start = () => {
  const $ = (id) => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => s.replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`);
  const ga = (more) => { if (window.gtag) window.gtag('event', 'se_topic_play', { topic: 'architecture', ...more }); };
  const box = { a: document.querySelector('[data-house="a"]'), b: document.querySelector('[data-house="b"]') };
  const teams = (s, ks) => new Set(ks.map((k) => OWNER[s][k])).size;
  let now = 'mail';
  const code = () => {
    const c = CHANGES.find((x) => x.id === now), name = { a: '照功能隔', b: '照會變的事隔' };
    $('diff').querySelector('div').innerHTML = ['a', 'b'].map((s) => `<section><h4>${name[s]}</h4>${(c ? Object.keys(c[s]) : READ[s]).map((k) => `<h5>${k}</h5><pre tabindex="0">${(c ? diff(HOUSES[s][k], c[s][k]).filter(([m]) => m !== ' ') : HOUSES[s][k].split('\n').map((l) => [' ', l])).map(([m, l]) => m === '-' ? `<del>− ${esc(l.trim())}</del>` : m === '+' ? `<ins>＋ ${esc(l.trim())}</ins>` : `<span>${esc(l)}</span>`).join('')}</pre>`).join('')}</section>`).join('');
  };
  const draw = () => {
    const c = CHANGES.find((x) => x.id === now), on = { a: c ? Object.keys(c.a) : READ.a, b: c ? Object.keys(c.b) : READ.b };
    for (const s of ['a', 'b']) {
      const n = on[s].length, m = on[s === 'a' ? 'b' : 'a'].length;
      all('[data-room]', box[s]).forEach((r) => { const k = on[s].indexOf(r.dataset.room); const b = r.firstElementChild; r.classList.toggle('on', k >= 0); if (!c && k >= 0) b.dataset.k = k + 1; else delete b.dataset.k; });
      box[s].querySelector('.duo__n').classList.toggle('win', n < m);
      box[s].querySelector('.duo__n b').textContent = n;
      box[s].querySelector('[data-verb]').textContent = c ? '間要動' : '間要看';
      box[s].querySelector('[data-g]').textContent = ((g) => c ? (g === 1 ? '一組人自己改就好' : `${g} 組人要一起改`) : `${g} 組人寫的`)(teams(s, on[s]));
    }
    all('[data-try]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.try === now));
    $('say').textContent = document.querySelector(`[data-try="${now}"]`).nextElementSibling.dataset.t;
    $('diff').querySelector('summary').textContent = c ? '看真的改了哪幾行程式' : '看走過的這幾間，程式長什麼樣子';
    if ($('diff').open) code();
  };
  all('.duo__l p').forEach((p) => { p.dataset.t = p.textContent.replace(/^照功能隔 \d+ 間，照會變的事隔 \d+ 間。/, ''); });
  $('diff').addEventListener('toggle', () => { if ($('diff').open) code(); });

  /* 牆先蓋在哪裡 */
  let pick = [], years = 0;
  const day = (n) => `${n} 天`;
  const drawBet = () => {
    $('wallCnt').textContent = pick.length ? `${pick.length} 道，要 ${pick.length * 2} 天` : '一道都不蓋也可以';
    $('walls').innerHTML = WALLS.map((w) => `<button type="button" data-wall="${w.id}" aria-pressed="${pick.includes(w.id)}"><b>${w.t}</b><span>沒有牆，要動 ${w.rooms} 間</span></button>`).join('');
    if (!years) { $('wallRes').innerHTML = '<h3>先猜</h3><p class="ask">要動八間的那一件，是不是該最先蓋？</p><p class="ask__n">挑好以後，過完這一年再看。</p>'; return; }
    const r = bet(pick, years), top = best(years), name = (b) => b.length ? b.map((id) => `「${WALLS.find((w) => w.id === id).t}」`).join('') : '一道都不蓋', same = r.days === top.days, max = Math.max(...r.rows.flatMap((x) => [x.days, x.other]), 1);
    $('wallRes').innerHTML = `<h3>${years === 1 ? '這一年過完了' : `用了 ${years} 年`}<small>${years === 1 ? '' : '每年改的次數都一樣'}</small></h3>
      <div class="nums"><p class="${same ? 'full' : 'low'}"><b>${r.days}</b>天，你的蓋法</p><p class="full"><b>${top.days}</b>天，最省的蓋法</p></div>
      <ul class="bill">${r.rows.map((x) => `<li${x.on ? ' class="on"' : ''}><b>${x.t}<small>改了 ${x.n} 次，${x.on ? '有牆' : '沒牆'}</small></b><i style="width:${x.days / max * 100}%"></i><span>${day(x.days)}</span></li>`).join('')}</ul>
      <div class="yrs" role="group" aria-label="這個系統要用幾年">${[1, 3, 5].map((y) => `<button type="button" data-yr="${y}" aria-pressed="${y === years}">用 ${y} 年</button>`).join('')}</div>
      <p class="say">${same ? '這就是最省的蓋法。' : `最省的是${top.b.length ? '只蓋' : ''}${name(top.b)}。`}${{ 1: '「名單放在哪裡」要動八間，看起來最該蓋，可是這一年一次都沒改過。值不值得，看的是動幾間，再乘上改幾次。', 3: '用得越久，牆越划算：寄信廠商也值得蓋了。名單那一道，還是用不到。', 5: '連電話那一道都回本了。沒有發生過的那一件，過了五年還是白蓋。不過要是它真的發生，八間要一起動，所以它值得先問一句：多久會來？' }[years]}</p>`;
  };
  drawBet();
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button'), d = b && b.dataset;
    if (!d) return;
    const again = (sel) => { const x = document.querySelector(sel); if (x) x.focus({ preventScroll: true }); };
    if (d.try) { now = d.try; draw(); ga({ item: now }); }
    else if (d.wall) { pick = pick.includes(d.wall) ? pick.filter((k) => k !== d.wall) : [...pick, d.wall]; drawBet(); again(`[data-wall="${d.wall}"]`); }
    else if (b.id === 'wallGo') { years = years || 1; drawBet(); if (matchMedia('(max-width: 960px)').matches) $('wallRes').scrollIntoView(); ga({ item: 'walls' }); }
    else if (d.yr) { years = +d.yr; drawBet(); again(`[data-yr="${d.yr}"]`); }
  });
};
if (typeof document !== 'undefined') start();
