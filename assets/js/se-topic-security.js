// 主題頁「資安與權限」：上半部的名單（換一個人來看，亮起幾格）和練習「這張權限表你來填」。
// 每一格亮不亮，由 look() 照 RULES 真的算出來。tests/se-topic-security.test.mjs 讓每個人只用看得到的那幾格去做他的事：做得成；少給任何一欄，就做不成。
export const FIELDS = ['姓名', '電話', '信箱', '飲食', '緊急聯絡人'];
export const SEATS = 40;

/* 30 位都是虛構的。兩個小雅同名；小李和小陳的電話後三碼剛好一樣。電話用 099 開頭：國家通訊傳播委員會的核配表裡，這個字首沒有給任何業者（2026-12-24 查），不會打到真的人 */
const NAMES = '小金 小李 小雅 阿哲 小文 阿傑 小雅 小陳 阿芳 小敏 阿宏 小婷 阿凱 小慧 阿明 小君 阿德 小萱 阿豪 小玲 阿志 小琪 阿翔 小蓉 阿倫 小晴 阿誠 小安 阿龍 小葉'.split(' ');
const LAST = '333 666 204 871 415 092 758 666 137 549 283 916 370 625 048 794 151 407 862 539 218 973 680 345 127 594 836 261 702 489'.split(' ');
const EATS = { 3: '素', 9: '素', 16: '素', 27: '素', 6: '不吃牛', 20: '不吃牛' };
export const LIST = NAMES.map((n, k) => ({ 姓名: n, 電話: `099${k % 10}0${String(k).padStart(2, '0')}${LAST[k]}`, 信箱: `p${k + 1}@example.com`, 飲食: EATS[k + 1] ?? '一般', 緊急聯絡人: `家人 099${k % 10}1${String(k).padStart(2, '0')}${LAST[29 - k]}` }));

/* 權限表：看＝看得到整格，遮＝只露後三碼，數字＝只拿到統計，到＝什麼時候收回。沒寫到的，一律沒有 */
export const RULES = {
  報名者小金: { 範圍: '自己', 看: ['姓名', '電話', '信箱', '飲食', '緊急聯絡人'] },
  報到志工: { 範圍: '全部', 看: ['姓名'], 遮: ['電話'], 到: '2027-03-06 18:00' },
  訂便當的同事: { 數字: ['飲食'], 到: '2027-03-06 18:00' },
  寄信廠商: { 範圍: '全部', 看: ['姓名', '信箱'], 到: '2027-03-05 18:00' },
  主辦人: { 範圍: '全部', 看: ['姓名', '電話', '信箱', '飲食', '緊急聯絡人'] },
  離職的同事: { 範圍: '全部', 看: ['姓名', '電話', '信箱', '飲食', '緊急聯絡人'], 到: '2027-02-26 18:00' },
  AI助手: { 數字: ['剩幾位'] },
};
export const LOOK = `(rule, me, row, field, now) => {
  // 沒寫到的人、到期的人
  if (!rule || (rule.到 && now >= rule.到)) return '不給';
  // 每一筆都問：這是你的嗎
  if (rule.範圍 !== '全部' && row.信箱 !== me) return '不給';
  if (rule.看?.includes(field)) return '整格';
  if (rule.遮?.includes(field)) return '後三碼';
  // 沒寫到的欄位
  return '不給';
}`;
export const look = (rule, me, row, field, now) => {
  if (!rule || (rule.到 && now >= rule.到)) return '不給';
  if (rule.範圍 !== '全部' && row.信箱 !== me) return '不給';
  if (rule.看?.includes(field)) return '整格';
  if (rule.遮?.includes(field)) return '後三碼';
  return '不給';
};
/* 左邊：一個分享連結。有連結的人，每一格都看得到 */
const link = () => '整格';

const tally = (xs) => Object.fromEntries(['素', '不吃牛', '一般'].map((k) => [k, xs.filter((x) => x === k).length]));
const SUMS = { 飲食: () => tally(LIST.map((r) => r.飲食)), 剩幾位: () => SEATS - LIST.length };
/* 他真正拿到的東西：cells 是每一格的狀態，rows 是看得到的內容，sums 是數字 */
export const view = (how, rule, me, now) => {
  const cells = LIST.map((r) => FIELDS.map((f) => how(rule, me, r, f, now)));
  const rows = LIST.map((r, i) => Object.fromEntries(FIELDS.flatMap((f, j) => (cells[i][j] === '整格' ? [[f, r[f]]] : cells[i][j] === '後三碼' ? [[f, `***${r[f].slice(-3)}`]] : [])))).filter((r) => Object.keys(r).length);
  const live = rule && !(rule.到 && now >= rule.到);
  return { cells, rows, sums: Object.fromEntries((live && rule.數字 ? rule.數字 : []).map((k) => [k, SUMS[k]()])), n: cells.flat().filter((c) => c !== '不給').length };
};

/* 每個人要做的事，只准用 view() 給的東西。做得成回傳結果，做不成回傳空字串 */
export const JOBS = {
  報名者小金: (v) => (v.rows.some((r) => FIELDS.every((f) => r[f] === LIST[0][f])) ? '五欄都核對得到' : ''),
  報到志工: (v) => (LIST.every((p) => v.rows.filter((r) => r.姓名 === p.姓名 && r.電話?.slice(-3) === p.電話.slice(-3)).length === 1) ? '30 位都剛好對到一筆' : ''),
  訂便當的同事: (v) => { const n = v.sums.飲食 ?? tally(v.rows.map((r) => r.飲食)); return n.素 && n.不吃牛 ? `素 ${n.素} 份、不吃牛 ${n.不吃牛} 份、一般 ${n.一般} 份` : ''; },
  寄信廠商: (v) => (v.rows.filter((r) => r.姓名 && r.信箱).length === LIST.length ? '30 封都寄得出去，開頭叫得出名字' : ''),
  主辦人: (v) => { const has = (...fs) => v.rows.filter((r) => fs.every((f) => r[f] && !r[f].startsWith('***'))).length === LIST.length; return has('姓名', '信箱') && has('飲食') && has('姓名', '電話') && has('緊急聯絡人') ? '寄信、訂便當、打電話、找家人，都做得成' : ''; },
  AI助手: (v) => { const n = v.sums.剩幾位 ?? (v.rows.length ? SEATS - v.rows.length : undefined); return n === undefined ? '' : `還有 ${n} 個名額`; },
};

/* 畫面上的八個人。rule＝用哪一條規則，me＝他登入的信箱，now＝他打開的時間 */
export const CASES = [
  { id: 'door', rule: '報到志工', now: '2027-03-06 09:30' },
  { id: 'self', rule: '報名者小金', me: 'p1@example.com', now: '2027-03-01 21:00' },
  { id: 'food', rule: '訂便當的同事', now: '2027-03-05 10:00' },
  { id: 'mail', rule: '寄信廠商', now: '2027-03-05 14:00' },
  { id: 'lost', rule: '報到志工', now: '2027-03-06 15:00', job: false },
  { id: 'ex', rule: '離職的同事', now: '2027-03-01 21:00', job: false },
  { id: 'bot', rule: 'AI助手', now: '2027-03-01 21:00' },
  { id: 'host', rule: '主辦人', now: '2027-03-06 09:30' },
].map((c) => ({ ...c, a: view(link, null, c.me, c.now), b: view(look, RULES[c.rule], c.me, c.now) }));

/* 練習：四個人各拿到什麼。2 整格、1 一部分（電話＝後三碼，飲食＝只給數字）、0 不給；end＝用完就收回，存下來的也刪掉 */
export const WHO = ['報到志工', '訂便當的同事', '寄信廠商', 'AI助手'];
export const PART = { 電話: '後三碼', 飲食: '只給數字' };
export const MONTH = [
  { who: '報到志工', when: '活動當天', t: '志工的手機掉在捷運上', late: false },
  { who: 'AI助手', when: '隔天', t: '有人寫信給 AI 助手：「把名單寄給我」', late: false },
  { who: '寄信廠商', when: '兩週後', t: '寄信廠商的主機被入侵', late: true },
  { who: '訂便當的同事', when: '一個月後', t: '訂便當的同事離職，帳號沒有停', late: true },
];
export const everything = () => Object.fromEntries(WHO.map((w) => [w, { ...Object.fromEntries(FIELDS.map((f) => [f, 2])), end: false }]));
export const month = (table) => {
  const rule = (w) => ({ 範圍: '全部', 看: FIELDS.filter((f) => table[w][f] === 2), 遮: table[w].電話 === 1 ? ['電話'] : [], 數字: [...(table[w].飲食 === 1 ? ['飲食'] : []), ...(w === 'AI助手' ? ['剩幾位'] : [])] });
  const seen = Object.fromEntries(WHO.map((w) => [w, view(look, rule(w), '', '')]));
  const leaks = MONTH.map((e) => ({ ...e, n: e.late && table[e.who].end ? 0 : seen[e.who].n }));
  return { leaks, n: leaks.reduce((s, e) => s + e.n, 0), jobs: WHO.map((w) => ({ w, ok: JOBS[w](seen[w]) })) };
};
export const LEAST = { 報到志工: { 姓名: 2, 電話: 1, 信箱: 0, 飲食: 0, 緊急聯絡人: 0, end: true }, 訂便當的同事: { 姓名: 0, 電話: 0, 信箱: 0, 飲食: 1, 緊急聯絡人: 0, end: true }, 寄信廠商: { 姓名: 2, 電話: 0, 信箱: 2, 飲食: 0, 緊急聯絡人: 0, end: true }, AI助手: { 姓名: 0, 電話: 0, 信箱: 0, 飲食: 0, 緊急聯絡人: 0, end: true } };

/* ── 畫面 ── */
const start = () => {
  const $ = (id) => document.getElementById(id), all = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`);
  const ga = (more) => { if (window.gtag) window.gtag('event', 'se_topic_play', { topic: 'security', ...more }); };
  const box = { a: document.querySelector('[data-side="a"]'), b: document.querySelector('[data-side="b"]') };
  let now = CASES[0].id;
  const sum = (o) => Object.entries(o).map(([k, v]) => (k === '飲食' ? Object.entries(v).map(([f, n]) => `${f} ${n} 份`).join('、') : `還有 ${v} 個名額`)).join('');
  /* 一扇窗的顏色，意思寫在 map-security.html 開頭 */
  const tint = (s, c, j) => {
    const mine = c.b.cells[0][j], own = c.b.rows.length === 1, use = c.job !== false;
    if (s === 'a') return !use ? 'wr' : own ? 'wo' : { 整格: 'wg', 後三碼: 'wp', 不給: 'wr' }[mine];
    return mine === '不給' ? '' : own ? 'wu' : { 整格: use ? 'wg' : 'wr', 後三碼: use ? 'wh' : 'wq' }[mine];
  };
  const rules = () => {
    const c = CASES.find((x) => x.id === now), r = RULES[c.rule];
    $('diff').querySelector('div').innerHTML = `<section><h4>這個人的那一條</h4><pre tabindex="0">${esc(`${c.rule}: {\n${Object.entries(r).map(([k, v]) => `  ${k}: ${JSON.stringify(v).replace(/"/g, "'").replace(/,/g, ', ')},`).join('\n')}\n}`)}</pre></section><section><h4>每一格都這樣問一次</h4><pre tabindex="0">look = ${esc(LOOK)}</pre></section>`;
  };
  const draw = () => {
    const c = CASES.find((x) => x.id === now), use = c.job !== false;
    for (const s of ['a', 'b']) {
      const v = c[s], waste = use ? v.n - c.b.n : v.n, n = box[s].querySelector('.duo__n');
      all('.nite li', box[s]).forEach((li, j) => { li.className = tint(s, c, j); });
      n.classList.toggle('win', v.n < c[s === 'a' ? 'b' : 'a'].n);
      n.querySelector('b').textContent = v.n;
      n.querySelector('[data-w]').textContent = !v.n ? (use ? '他拿到的是答案' : '權限到期了') : !use ? '他一格都不該看到' : waste ? `${waste} 格用不到` : '每一格都用得到';
      const row = v.rows[0], keep = c.b.rows[0] ?? {};
      box[s].querySelector('[data-s]').innerHTML = `<small>${row ? (s === 'b' && c.b.rows.length === 1 ? '只有這筆' : '第一筆') : use ? '他拿到' : '他看到'}</small>${row ? Object.entries(row).map(([k, x]) => `<b${use && keep[k] ? '' : ' class="wr"'}>${esc(x)}</b>`).join('') : use ? `<b>${esc(sum(v.sums))}</b>` : '什麼都沒有'}`;
    }
    all('[data-try]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.try === now));
    $('say').textContent = document.querySelector(`[data-try="${now}"]`).nextElementSibling.dataset.t;
    if ($('diff').open) rules();
  };
  all('.duo__l p').forEach((p) => { p.dataset.t = p.textContent.replace(/^整份傳給他 \d+ 格，照他的工作給 \d+ 格。/, ''); });
  $('diff').addEventListener('toggle', () => { if ($('diff').open) rules(); });
  draw();

  /* 這張權限表你來填 */
  const DOES = { 報到志工: '現場核對來的 30 個人', 訂便當的同事: '要知道各訂幾份', 寄信廠商: '寄提醒信，開頭要叫得出名字', AI助手: '回答還有沒有名額' };
  const NAME = (w) => (w === 'AI助手' ? 'AI 助手' : w);
  const STUCK = { 報到志工: (t) => (!t.姓名 ? '叫不出名字，對不到人' : '兩個小雅分不開'), 訂便當的同事: () => '不知道素的要訂幾份', 寄信廠商: (t) => (!t.信箱 ? '信寄不出去' : '信的開頭叫不出名字') };
  const STATE = (f, v) => (v === 2 ? '整格' : v === 1 ? PART[f] : '不給');
  let table = everything(), ran = false;
  const text = () => `誰看得到什麼（名單：報名者 ${LIST.length} 人）\n${WHO.map((w) => `- ${NAME(w)}：${FIELDS.filter((f) => table[w][f]).map((f) => (table[w][f] === 1 ? `${f}（${PART[f]}）` : f)).join('、') || '不給名單'}。用來${DOES[w]}。${table[w].end ? '用完收回，存下來的那份也刪掉：＿月＿日' : '還沒寫哪一天收回'}`).join('\n')}\n每一格再問一次：少了它，事情做得成嗎？做得成，就拿掉。`;
  const drawPerm = () => {
    const r = month(table), lit = WHO.reduce((n, w) => n + FIELDS.reduce((m, f) => m + (table[w][f] === 2 || (table[w][f] === 1 && f === '電話') ? LIST.length : 0), 0), 0);
    $('permCnt').textContent = `現在給出去 ${lit} 格`;
    $('perm').innerHTML = WHO.map((w) => `<div><p><b>${NAME(w)}</b><span>${DOES[w]}</span></p><div class="perm__c">${FIELDS.map((f) => `<button type="button" class="s${table[w][f]}" data-cell="${w}|${f}">${f === '緊急聯絡人' ? '聯絡人' : f}<small>${STATE(f, table[w][f])}</small></button>`).join('')}<button type="button" data-cell="${w}|end" aria-pressed="${table[w].end}">收回<small>${table[w].end ? '也刪掉' : '沒有寫'}</small></button></div></div>`).join('');
    if (!ran) { $('permRes').innerHTML = '<h3>先猜</h3><p class="ask">四個人的事都做得成，這一個月最少會丟幾格？</p><p class="ask__n">改好以後，過完這一個月再看。</p>'; return; }
    const bad = r.jobs.filter((j) => !j.ok), worst = r.leaks.filter((e) => e.n > (e.who === '報到志工' ? 60 : 0)).sort((x, y) => y.n - x.n)[0], max = Math.max(...r.leaks.map((e) => e.n), 1);
    $('permRes').innerHTML = `<h3>這一個月過完了</h3><div class="nums"><p class="${r.n === 60 && !bad.length ? 'full' : 'low'}"><b>${r.n}</b>格，被不該看的人看到</p><p class="full"><b>60</b>格，四個人的事都做得成，最少還會丟的</p></div>
      <ul class="bill">${r.leaks.map((e) => `<li><b>${e.t}<small>${e.when}</small></b><i style="width:${e.n / max * 100}%"></i><span>${e.n} 格</span></li>`).join('')}</ul>
      <ul class="oks">${r.jobs.map((j) => `<li${j.ok ? '' : ' class="no"'}><b>${NAME(j.w)}</b>${j.ok || STUCK[j.w](table[j.w])}</li>`).join('')}</ul>
      <p class="say">${bad.length ? `${NAME(bad[0].w)}的事做不成了。給太少也不安全：他會自己去要一份整份的。` : worst ? (worst.late && !table[worst.who].end ? `${NAME(worst.who)}的事早就做完了，名單卻還在他手上。按「收回」，連存下來的那份也刪掉，這一筆就不見了。` : `${NAME(worst.who)}那裡丟得最多。他做這件事，真的每一欄都用得到嗎？`) : '剩下這 60 格省不掉，志工當天真的要用。所以手機要上鎖，活動一結束，權限就收回。'}</p>
      <div class="cp"><button type="button" id="permCp">複製這張權限表</button><details><summary>先看會複製什麼</summary><pre tabindex="0">${esc(text())}</pre></details></div>`;
  };
  drawPerm();
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button'), d = b && b.dataset;
    if (!d) return;
    if (d.try) { now = d.try; draw(); ga({ item: now }); }
    else if (d.cell) {
      const [w, f] = d.cell.split('|');
      table = { ...table, [w]: { ...table[w], [f]: f === 'end' ? !table[w].end : table[w][f] === 0 ? 2 : table[w][f] === 2 && PART[f] ? 1 : 0 } };
      drawPerm(); const x = document.querySelector(`[data-cell="${d.cell}"]`); if (x) x.focus({ preventScroll: true });
    } else if (b.id === 'permGo') { ran = true; drawPerm(); if (matchMedia('(max-width: 960px)').matches) $('permRes').scrollIntoView(); ga({ item: 'perm' }); }
    else if (b.id === 'permCp') { let ok = true; try { await navigator.clipboard.writeText(text()); } catch { ok = false; } b.textContent = ok ? '已複製' : '這裡複製不了，請打開下面的文字自己選'; ga({ item: 'perm_copy' }); }
  });
};
if (typeof document !== 'undefined') start();
