/* rwa-overview.js：〈RWA 是什麼〉各圖的互動（步驟引擎在 article-fx.js） */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var press = function (list, on) { list.forEach(function (b) { b.setAttribute('aria-pressed', String(b === on)); }); };
  var hold = function (fig) { if (fig.fx) fig.fx.pause(true); };
  var note = function (fig, step) { return $('.fx-notes:not([hidden])', fig).children[Math.max(step, 1) - 1]; };

  /* ---------- 圖 1：各記各的、共用一本帳 ---------- */
  function way() {
    var fig = $('#rw-way');
    if (!fig) return;
    var tabs = $$('.ak-tabs button', fig), phone = $('.rw-phone', fig);
    var a = $$('.rw-bank.is-a .rw-book li', fig), b = $$('.rw-bank.is-b .rw-book li', fig);
    var slips = $$('.rw-slips li', fig), one = $$('.rw-one .rw-book li', fig);
    var mode = 'own';

    function lit(list, n, now) {
      list.forEach(function (x, i) {
        x.classList.toggle('is-wait', i >= n);
        x.classList.toggle('is-now', !!now && i < n);
      });
    }
    function draw(step) {
      var s = Math.max(step, 1);
      fig.classList.toggle('is-one', mode === 'one');
      fig.classList.toggle('is-done1', mode === 'own' ? s >= 3 : s >= 4);
      phone.classList.toggle('is-now', s === 1 || (mode === 'one' && s === 4));
      if (mode === 'own') {
        lit(a, s >= 3 ? 3 : 2, s === 1);
        lit(b, s >= 3 ? 3 : s >= 2 ? 2 : 0, s === 2);
        lit(slips, s >= 3 ? 3 : 0);
      } else {
        lit(one, s >= 3 ? 3 : s === 2 ? 1 : 0, s === 2);
      }
    }
    function route(name) {
      mode = name;
      var use = $('.fx-notes[data-route="' + name + '"]', fig);
      press(tabs, tabs.filter(function (t) { return t.dataset.route === name; })[0]);
      if (fig.fx) { fig.fx.use(use); return; }
      $$('.fx-notes', fig).forEach(function (o) { o.hidden = o !== use; });
      draw(use.children.length); /* 不播動畫時，直接給最後的樣子 */
    }
    fig.classList.add('is-on');
    fig.addEventListener('fx:step', function (e) { draw(e.detail.step); });
    tabs.forEach(function (t) { t.addEventListener('click', function () { route(t.dataset.route); }); });
    draw(3);
  }

  /* ---------- 圖 3：各交各的、綁在一起 ---------- */
  function dvp() {
    var fig = $('#rw-dvp');
    if (!fig) return;
    var s = { tie: 1, cash: 0 }, out = $('.rw-out', fig);
    var set = { tie: $$('[data-tie]', fig), cash: $$('[data-cash]', fig) };
    var say = {
      '0,1': ['is-ok', '兩邊都收到了', '這次看不出和綁在一起有什麼差別。'],
      '0,0': ['is-bad', '賣方兩頭空', '債券已經交出去，錢卻沒收到。'],
      '1,1': ['is-ok', '兩邊都完成', '債券到買方手上，貨款到賣方手上。'],
      '1,0': ['', '兩邊都沒動', '債券還在賣方手上。但賣方得另外找買家，可能要降價。']
    };
    function draw() {
      var tie = !!s.tie, cash = !!s.cash, v = say[s.tie + ',' + s.cash];
      fig.classList.toggle('is-free', !tie);
      fig.classList.toggle('is-tie', tie);
      fig.classList.toggle('is-swap', tie && cash);
      fig.classList.toggle('is-nocash', !cash);
      fig.classList.toggle('is-bond-go', !tie || cash);
      fig.classList.toggle('is-cash-go', cash);
      out.className = 'rw-out ' + v[0];
      $('b', out).textContent = v[1];
      $('span', out).textContent = v[2];
      Object.keys(set).forEach(function (k) {
        press(set[k], set[k].filter(function (b) { return Number(b.dataset[k]) === s[k]; })[0]);
      });
    }
    Object.keys(set).forEach(function (k) {
      set[k].forEach(function (b) {
        b.addEventListener('click', function () {
          hold(fig);
          s[k] = Number(b.dataset[k]);
          out.setAttribute('aria-live', 'polite'); /* 自己按了才唸出結果，自動播放時不唸 */
          draw();
        });
      });
    });
    fig.addEventListener('fx:step', function (e) {
      out.removeAttribute('aria-live');
      var v = note(fig, e.detail.step).dataset.s.split(',').map(Number);
      s.tie = v[0];
      s.cash = v[1];
      draw();
    });
    draw();
  }

  /* ---------- 圖 4：兩套標準各在哪一關停下 ---------- */
  function gate() {
    var fig = $('#rw-gate');
    if (!fig) return;
    var picks = $$('[data-case]', fig), old = $('[data-std="20"]', fig), neo = $('[data-std="3643"]', fig);
    /* 每種情況：停在第幾關（0＝全過）、說明 */
    var say = {
      ok: [['is-pass', '過關', '標準只提到餘額要夠。甲的餘額夠，這筆就轉得過去。'], 0, ['is-pass', '過關', '六個條件都成立。']],
      id: [['is-pass', '過關', '標準只提到餘額，沒有規定要查乙的身分。'], 2, ['is-stop', '停在第 2 關', '乙要先登錄在名單上，並通過資格驗證。']],
      ice: [['is-pass', '過關', '標準裡沒有凍結這一項。'], 1, ['is-stop', '停在第 1 關', '扣掉被凍結的部分，甲能動用的餘額不夠。']],
      cap: [['is-pass', '過關', '標準沒有規定每個人最多持有多少。'], 6, ['is-stop', '停在第 6 關', '乙手上的加上這一筆，會超過發行人設定的上限。']],
      key: [['is-note', '沒有規定', '代幣還在舊錢包，怎麼取回，標準沒有寫。'], 0, ['is-note', '可以取回', '核對身分後，由授權的管理者把代幣移到乙的新錢包。']]
    };
    function tell(box, v) {
      var p = $('.rw-res', box);
      p.className = 'rw-res ' + v[0];
      $('b', p).textContent = v[1];
      $('span', p).textContent = v[2];
    }
    function draw(k) {
      var v = say[k], stop = v[1], moved = k !== 'key';
      fig.classList.toggle('is-key', !moved); /* 弄丟金鑰不是轉帳，換成找回的三步 */
      $('.rw-gates li', old).classList.toggle('is-ok', moved);
      $$('.rw-gates li', neo).forEach(function (li, i) {
        li.classList.toggle('is-ok', moved && (!stop || i < stop - 1));
        li.classList.toggle('is-no', !!stop && i === stop - 1);
      });
      tell(old, v[0]);
      tell(neo, v[2]);
      press(picks, picks.filter(function (b) { return b.dataset.case === k; })[0]);
    }
    fig.classList.add('is-on');
    picks.forEach(function (b) {
      b.addEventListener('click', function () {
        hold(fig);
        $$('.rw-res', fig).forEach(function (p) { p.setAttribute('aria-live', 'polite'); });
        draw(b.dataset.case);
      });
    });
    fig.addEventListener('fx:step', function (e) {
      $$('.rw-res', fig).forEach(function (p) { p.removeAttribute('aria-live'); });
      draw(note(fig, e.detail.step).dataset.c);
    });
    draw('id');
  }

  /* ---------- 圖 5：金條一塊一塊疊出來 ---------- */
  function size() {
    var fig = $('#rw-size');
    if (!fig) return;
    $$('.rw-bars i', fig).forEach(function (x, i) { x.style.transitionDelay = i * 38 + 'ms'; });
    fig.addEventListener('fx:step', function (e) { fig.classList.toggle('is-grown', e.detail.step >= 2); });
  }

  /* ---------- 圖 7：三題 ---------- */
  function ask() {
    var fig = $('#rw-ask');
    if (!fig) return;
    var got = {}, sets = $$('fieldset', fig), out = $('.rw-ver', fig);
    var miss = {
      save: '先請兩家各拿一張原本要核對的單據，找出哪一張能省。',
      back: '先想好出差錯時怎麼還原報價、付款和交貨紀錄。',
      dup: '兩邊照舊各記各的，月底還多對一本鏈上的帳。'
    };
    function tell(h, p) { $('b', out).textContent = h; $('span', out).textContent = p; }
    function draw() {
      var ks = sets.map(function (f) { return f.dataset.q; });
      var bad = ks.filter(function (k) { return got[k] === 0; });
      var left = ks.filter(function (k) { return got[k] === undefined; }).length;
      if (bad.length) tell('先把上鏈計畫放慢一點。', bad.map(function (k) { return miss[k]; }).join(''));
      else if (left) tell('還有 ' + left + ' 題。', '三題都過關，才往下談上鏈。');
      else tell('可以往下談了。', '接著算一算能省多少核對的工，再和不上鏈的做法比一次。');
    }
    sets.forEach(function (f) {
      var bs = $$('button', f);
      bs.forEach(function (b) {
        b.addEventListener('click', function () {
          got[f.dataset.q] = Number(b.dataset.v);
          press(bs, b);
          draw();
        });
      });
    });
  }

  function init() { way(); dvp(); gate(); size(); ask(); }
  /* 要在 article-fx.js 建好各圖之前掛上 fx:step 監聽 */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
