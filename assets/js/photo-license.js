/* 〈數位作品的授權與查證〉的查驗。指紋和簽名都在瀏覽器裡真的算一次，沒有連到任何伺服器。
   上半部是純計算，tools/build-photo-license.mjs 和 tests/photo-license.test.mjs 也用同一份。
   需要 crypto.subtle（https 或本機才有）；沒有的話頁面改用事先算好的 want，並說明原因。 */
const enc = new TextEncoder();
export const SELL = '印成商品販售';
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const bytes = (b64) => Uint8Array.from(atob(b64.replaceAll('-', '+').replaceAll('_', '/')), (c) => c.charCodeAt(0));
export const sha256 = async (x) => hex(await crypto.subtle.digest('SHA-256', typeof x === 'string' ? enc.encode(x) : x));
/* 一把公鑰很長，用它的指紋前八個字當短碼，方便人對照 */
export const keyCode = async (k) => { const s = (await sha256(new Uint8Array([4, ...bytes(k.x), ...bytes(k.y)]))).slice(0, 8).toUpperCase(); return `${s.slice(0, 4)} ${s.slice(4)}`; };
export const signed = async (text, sig, k) => crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, await crypto.subtle.importKey('jwk', k, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']), bytes(sig), enc.encode(text));
export const written = (text) => text.match(/^檔案指紋：([0-9a-f]{64})$/m)?.[1];
export const sells = (text) => new RegExp(`^可以：.*${SELL}`, 'm').test(text);
/* 四項檢查。前兩項有一項沒過，文件本身就不能信，後兩項不用看（null） */
export const check = async (doc, sha, data) => {
  const mine = data.keys[doc.key].jwk, pub = data.keys[data.published].jwk;
  const who = mine.x === pub.x && mine.y === pub.y, kept = await signed(doc.text, doc.sig, mine), go = who && kept;
  return { who, kept, same: go ? sha === written(doc.text) : null, use: go ? sells(doc.text) : null };
};
export const passed = (r) => r.who && r.kept && r.same && r.use;
export const differ = (a, b) => [...a].filter((c, i) => c !== b[i]).length;
/* 讀者貼上的指紋，和檔案算出來的比。整行一起貼、分段貼、大小寫不同都認得 */
export const match = (h, typed) => {
  const t = typed.trim().toLowerCase(), find = (s) => s.match(/(?:^|[^0-9a-f])([0-9a-f]{64})(?![0-9a-f])/)?.[1], w = find(t) ?? find(t.replace(/\s/g, ''));
  return !t ? 'none' : !w ? 'short' : w === h ? 'same' : 'diff';
};

/* ── 以下只在頁面上執行 ── */
const start = async () => {
  const $ = (s, r = document) => r.querySelector(s), all = (s, r = document) => [...r.querySelectorAll(s)];
  const root = $('main.lic'); if (!root) return;
  const { signed: data, checks, skip, cases, base } = JSON.parse($('#licData').textContent), canRun = !!globalThis.crypto?.subtle, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((r) => { setTimeout(r, calm ? 0 : ms); });
  /* 記下哪一段有人動手，同一段只記第一次；事件名稱和學習區其他互動一致 */
  const used = new Set(), ga = (item) => { if (window.gtag && !used.has(item)) { used.add(item); window.gtag('event', 'se_topic_play', { topic: 'photo_license', item }); } };

  /* 出處：桌機直接攤開，手機先收成一行 */
  if (matchMedia('(min-width: 901px)').matches) all('.lic-c__s').forEach((d) => { d.open = true; });

  /* 先選一張：選了才揭曉，三張的理由一起打開 */
  const three = $('.lic-3');
  all('button', three).forEach((b) => b.addEventListener('click', () => { const li = b.closest('li'); three.classList.add('done'); li.classList.add('pick'); $('.lic-3__w', li).focus({ preventScroll: true }); ga('pick'); }));

  /* 全貌：指到哪一項，授權書上那一塊就亮起來 */
  const map = $('.lic-map__g'); let last = '';
  all('[data-z]', map).forEach((el) => { const on = () => { map.dataset.on = el.dataset.z; if (last !== el.dataset.z) { last = el.dataset.z; ga('map'); } }; el.addEventListener('pointerenter', on); el.addEventListener('click', on); });
  map.addEventListener('pointerleave', () => { delete map.dataset.on; });

  /* 道理 1：問題 → 哪張紙答得出來 */
  const ask = $('.lic-ask'), say = { to: '付款紀錄答得出來。帳本上有收款的地址。', paid: '收據答得出來。店家把錢對上這張訂單，才會寫已付款。', what: '收據和授權書都有寫。授權書還寫了檔案指紋。', use: '只有授權書答得出來。付款紀錄和收據都沒寫。' };
  $('.lic-ask__q', ask).hidden = false; $('[data-out]', ask).textContent = '點上面的問題，答得出來的那一行會亮。';
  all('[data-q]', ask).forEach((b) => b.addEventListener('click', () => {
    all('[data-q]', ask).forEach((x) => x.setAttribute('aria-pressed', x === b));
    all('dd', ask).forEach((d) => d.classList.toggle('hit', d.dataset.a === b.dataset.q));
    all('dl', $('.lic-ask__p', ask)).forEach((d) => d.classList.toggle('none', !$('.hit', d)));
    $('[data-out]', ask).textContent = say[b.dataset.q]; ga('ask');
  }));

  const nocrypto = () => { $('[data-nocrypto]').hidden = false; $('.lic-all').open = true; };
  if (!canRun) { nocrypto(); return; }
  const owner = data.keys[data.published].jwk;

  /* 道理 2：改字，簽名重算 */
  const box = $('#lict'), out = $('.lic-try__o'), first = data.docs.b.text, edit = {
    cut: (t) => t.replace('不可以：', '可以：'), no: (t) => t.replace('第 1 號', '第 2 號'), space: (t) => t.replace('授權人：', '授權人： '), back: () => first,
  };
  let turn = 0;
  const judge = async () => {
    const mine = ++turn, text = box.value, ok = await signed(text, data.docs.b.sig, owner);
    if (mine !== turn) return;
    out.dataset.state = ok ? 'ok' : 'no'; $('[data-say]', out).textContent = ok ? '簽名對得上' : '簽名對不上';
    $('[data-why]', out).textContent = ok ? '這份文字，和簽的時候一字不差。' : '文字和簽的時候不一樣。少一個字、多一個空格都算。';
  };
  box.readOnly = false; $('.lic-try__b').hidden = false; box.addEventListener('input', () => { judge(); ga('edit'); });
  all('[data-do]').forEach((b) => b.addEventListener('click', () => { box.value = edit[b.dataset.do](box.value); judge(); ga('edit'); }));

  /* 兩張照片的指紋：整個檔案抓下來重算 */
  const sha = {};
  const print = async (k) => { sha[k] ??= sha256(await (await fetch(base + data.photos[k].src)).arrayBuffer()); return sha[k]; };
  const paint = (el, h) => el.replaceChildren(...h.match(/.{8}/g).map((x) => { const s = document.createElement('span'); s.textContent = x; s.style.setProperty('--h', `#${x.slice(0, 6)}`); return s; }));
  const seen = (el, fn) => { const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: '0px 0px -18% 0px' }); io.observe(el); };
  const own = $('.lic-own');
  seen(own, async () => {
    const [a, b] = await Promise.all([print('original'), print('resaved')]);
    paint($('[data-sha="original"]'), a); paint($('[data-sha="resaved"]'), b); $('[data-n]', own).textContent = differ(a, b); $('[data-live]', own).hidden = false;
  });
  const PINKY = '595f5c73c3d9c3f25d84365be9ffcebe98e859286776896cfac0c8eb38cd30f2', mine = $('[data-mine]');
  $('.lic-own__f').hidden = false;
  const typed = $('#lich'), idle = mine.textContent, known = { [PINKY]: '這就是 Pinky 的原檔，和授權書上寫的指紋一字不差。', [data.photos.original.sha]: '這是標著「練習用的原檔」的那個檔案。', [data.photos.resaved.sha]: '這是標著「重新存過一次」的那個檔案。' };
  let got;
  const tell = () => {
    if (!got) { mine.textContent = typed.value.trim() ? '接著選照片，就會幫你比。' : idle; return; }
    const c = document.createElement('code'), r = match(got.sha, typed.value); paint(c, got.sha); mine.dataset.s = r;
    mine.replaceChildren(`「${got.name}」的指紋：`, c, { short: '讀不出 64 個英數字的指紋。只貼那一串，再試一次。', same: '和貼上的指紋一字不差，就是那個檔案。', diff: '和貼上的指紋不一樣，不是那個檔案。' }[r] ?? known[got.sha] ?? '和這一頁列出的指紋都對不上，是另一個檔案。把這串存起來，下次收到檔案再算一次，就知道是不是同一個。');
  };
  $('#licf').addEventListener('change', async (e) => { const f = e.target.files[0]; if (!f) return; got = { name: f.name, sha: await sha256(await f.arrayBuffer()) }; tell(); ga('own'); });
  typed.addEventListener('input', tell);

  /* 查驗台：點一份，四項一項一項算 */
  const desk = $('.lic-dk'), paper = $('#licc'), sheet = $('.lic-dk__p'), stamp = $('[data-stamp]'), verdict = $('.lic-dk__v'), row = Object.fromEntries(all('.lic-dk__r li').map((li) => [li.dataset.k, li]));
  let run = 0;
  const show = async (id, by) => {
    const me = ++run, d = data.docs[id], c = cases.find((x) => x.id === id), key = data.keys[d.key].code;
    all('[data-c]', desk).forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === id)); $('[data-fb]').textContent = id.toUpperCase(); $('[data-fs]').textContent = c.from;
    d.text.split('\n').forEach((t, i) => { $(`[data-l="${i}"] span`, paper).textContent = t; });
    $('[data-key]', paper).textContent = key; $('[data-sig]', paper).textContent = `${d.sig.slice(0, 12)}…`; $('[data-photo]', paper).src = base + data.photos[d.photo].src;
    stamp.className = 'lic-stamp'; ['who', 'kept', 'same', 'use'].forEach((k) => { delete sheet.dataset[k]; });
    checks.forEach((x) => { row[x.id].dataset.s = 'wait'; $('[data-t]', row[x.id]).textContent = ''; $('[data-v]', row[x.id]).textContent = ''; });
    delete verdict.dataset.tone; $('[data-vb]').textContent = '查驗中…'; $('[data-vp]').textContent = '';
    if (by) ga('desk');
    let h, spare = []; try { h = await print(d.photo); } catch { delete sha[d.photo]; h = data.photos[d.photo].sha; spare = ['照片沒載到，用事先算好的指紋']; }
    const r = await check(d, h, data), proof = {
      who: [`這份 ${key}`, `公布的 ${data.keys[data.published].code}`], kept: r.kept ? ['用這把公鑰驗算：通過'] : ['用這把公鑰驗算：不通過', '簽名不會指出改了哪裡，標紅那一行是我們標的'],
      same: [`照片 ${h.slice(0, 16)}…`, `授權書 ${written(d.text).slice(0, 16)}…`, ...spare], use: ['這一項要自己讀，頁面只幫你找到那一行'],
    };
    for (const x of checks) {
      if (me !== run) return;
      const li = row[x.id], v = r[x.id];
      li.dataset.s = 'go'; await wait(330); if (me !== run) return;
      li.dataset.s = v === null ? 'na' : v ? 'ok' : 'no'; $('[data-t]', li).textContent = v === null ? skip : v ? x.ok : x.bad; if (v !== null) $('[data-v]', li).replaceChildren(...proof[x.id].map((t) => Object.assign(document.createElement('span'), { textContent: t })));
      if (v === false) sheet.dataset[x.id] = 'no';
      await wait(110);
    }
    if (me !== run) return;
    stamp.textContent = c.stamp; stamp.dataset.tone = c.tone; stamp.classList.add('in'); verdict.dataset.tone = c.tone; $('[data-vb]').textContent = c.stamp; $('[data-vp]').textContent = c.why;
  };
  desk.hidden = false; all('[data-c]', desk).forEach((b) => b.addEventListener('click', () => show(b.dataset.c, true))); seen(desk, () => { if (!run) show('a'); });

  /* 複製查驗卡 */
  if (navigator.clipboard) all('[data-copy]').forEach((b) => { b.hidden = false; const t = $('span', b), word = t.textContent; b.addEventListener('click', async () => { await navigator.clipboard.writeText($(`#${b.dataset.copy}`).textContent); t.textContent = '複製好了'; setTimeout(() => { t.textContent = word; }, 1800); }); });
};
if (typeof document !== 'undefined') start();
