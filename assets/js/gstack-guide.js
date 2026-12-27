/* gstack-guide.js：〈gstack 教學〉各圖的互動（步驟引擎在 article-fx.js，複製鈕在 article-kit.js） */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var press = function (list, on) { list.forEach(function (b) { b.setAttribute('aria-pressed', String(b === on)); }); };
  var hold = function (fig) { if (fig.fx) fig.fx.pause(true); };

  /* 小的複製鈕：按下去把文字放進剪貼簿 */
  function copier(cls, text, word, fig) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.innerHTML = '<i class="bi bi-clipboard" aria-hidden="true"></i><span></span>';
    $('span', b).textContent = word;
    b.addEventListener('click', function () {
      hold(fig);
      navigator.clipboard.writeText(text).then(function () {
        $('span', b).textContent = '已複製';
        setTimeout(function () { $('span', b).textContent = word; }, 1800);
      }, function () { $('span', b).textContent = '沒有複製成功，請手動選取'; });
    });
    return b;
  }

  /* ---------- 圖 1：三種走法，機器人走到目前這一站 ---------- */
  function map() {
    var fig = $('#gs-map');
    if (!fig) return;
    var board = $('.gs-board', fig), bot = $('.gs-bot', fig);
    var stops = $$('.gs-stops > li', fig), tabs = $$('.ak-tabs button', fig);
    var now = null;

    function list() { return $('.fx-notes:not([hidden])', fig); }
    function stops_of(use) { return $$('li', use).map(function (li) { return li.dataset.st; }); }
    function dim(has) { stops.forEach(function (li) { li.classList.toggle('is-off', has.indexOf(li.dataset.st) < 0); }); }
    function stand() {
      if (!now) return;
      var b = board.getBoundingClientRect(), p = $('.bi', now).getBoundingClientRect();
      var belt = getComputedStyle($('.gs-belt', fig)).display !== 'none';
      var k = b.width / board.offsetWidth || 1; /* 放大檢視時整張圖被縮放 */
      var x = belt ? p.left + p.width / 2 - b.left - bot.clientWidth * k / 2 : p.right - b.left - bot.clientWidth * k * .62;
      var y = belt ? b.height - (bot.clientHeight + 30) * k : p.top - b.top - bot.clientHeight * k * .42;
      bot.style.transform = 'translate(' + (x / k).toFixed(1) + 'px,' + (y / k).toFixed(1) + 'px)';
    }
    function mark(st) {
      now = null;
      stops.forEach(function (li) {
        var on = li.dataset.st === String(st);
        li.classList.toggle('is-now', on);
        if (on) now = li;
      });
      stand();
    }
    function route(name) {
      var use = $('.fx-notes[data-route="' + name + '"]', fig);
      press(tabs, tabs.filter(function (b) { return b.dataset.route === name; })[0]);
      fig.classList.toggle('is-say', name === 'say');
      dim(stops_of(use));
      if (fig.fx) { fig.fx.use(use); return; }
      $$('.fx-notes', fig).forEach(function (o) { o.hidden = o !== use; });
      mark(stops_of(use)[0]);
    }

    fig.classList.add('is-on');
    fig.addEventListener('fx:step', function (e) {
      var li = list().children[Math.max(e.detail.step, 1) - 1];
      if (li) mark(li.dataset.st);
    });
    tabs.forEach(function (b) { b.addEventListener('click', function () { route(b.dataset.route); }); });
    stops.forEach(function (li) {
      $('button', li).addEventListener('click', function () {
        if (stops_of(list()).indexOf(li.dataset.st) < 0) route('say'); /* 這條路線不經過這一站：改看每站說一句話 */
        if (fig.fx) fig.fx.userGo(stops_of(list()).indexOf(li.dataset.st) + 1);
        else mark(li.dataset.st);
      });
    });
    if (navigator.clipboard) {
      $$('.fx-notes q', fig).forEach(function (q) {
        q.parentNode.appendChild(copier('gs-copy', q.textContent.trim(), '複製這句', fig));
      });
    }
    dim(stops_of(list()));
    mark(stops_of(list())[0]);
    if ('ResizeObserver' in window) new ResizeObserver(stand).observe(board);
  }

  /* ---------- 圖 5：頁碼從 1 開始數，程式多跳了一頁 ---------- */
  function page() {
    var fig = $('#gs-page');
    if (!fig) return;
    var SIZE = 20, s = { cust: 45, page: 1, fix: 1 };
    var tix = $$('.gp-tix i', fig), out = $('.gp-out', fig);
    var groups = { cust: $$('[data-cust]', fig), page: $$('[data-page]', fig), fix: $$('[data-fix]', fig) };

    function draw() {
      var start = (s.fix ? s.page - 1 : s.page) * SIZE, pages = Math.ceil(s.cust / SIZE), seen = [];
      for (var i = start; i < Math.min(start + SIZE, s.cust); i++) seen.push(s.cust - i); /* 最新的在前面 */
      tix.forEach(function (t) {
        var n = Number(t.dataset.n);
        t.classList.toggle('is-none', n > s.cust);
        t.classList.toggle('is-on', seen.indexOf(n) >= 0);
        t.classList.toggle('is-lost', !s.fix && n <= s.cust && n > s.cust - SIZE); /* 修正前，翻到哪一頁都看不到的那幾張 */
      });
      $('b', out).textContent = seen.length ? seen[0] + ' 到 ' + seen[seen.length - 1] + ' 號' : '空白，什麼都沒有';
      out.classList.toggle('is-bad', !s.fix && (s.page === 1 || !seen.length));
      $('.gp-code .is-old', fig).hidden = !!s.fix;
      $('.gp-code .is-new', fig).hidden = !s.fix;
      Object.keys(groups).forEach(function (k) {
        press(groups[k], groups[k].filter(function (b) { return Number(b.dataset[k]) === s[k]; })[0]);
      });
      groups.page.forEach(function (b) { b.hidden = Number(b.dataset.page) > pages; });
    }

    Object.keys(groups).forEach(function (k) {
      groups[k].forEach(function (b) {
        b.addEventListener('click', function () {
          hold(fig);
          s[k] = Number(b.dataset[k]);
          s.page = Math.min(s.page, Math.ceil(s.cust / SIZE));
          out.setAttribute('aria-live', 'polite'); /* 自己按了才唸出結果，自動播放時不唸 */
          draw();
        });
      });
    });
    fig.addEventListener('fx:step', function (e) {
      out.removeAttribute('aria-live');
      var v = $$('.fx-notes > li', fig)[Math.max(e.detail.step, 1) - 1].dataset.s.split(',').map(Number);
      s.cust = v[0];
      s.page = v[1];
      s.fix = v[2];
      draw();
    });
    draw();
  }

  /* ---------- 圖 6：有人回答、沒人回答 ---------- */
  function guard() {
    var fig = $('#gs-guard');
    if (!fig) return;
    var tabs = $$('.ak-tabs button', fig);
    function show(who) {
      fig.classList.toggle('is-out', who === 'out');
      press(tabs, tabs.filter(function (b) { return b.dataset.who === who; })[0]);
      $('.gg-t-ask', fig).textContent = who === 'out' ? '只出現警告，指令照跑' : '停下來先問你';
    }
    tabs.forEach(function (b) { b.addEventListener('click', function () { hold(fig); show(b.dataset.who); }); });
    fig.addEventListener('fx:step', function (e) {
      show($$('.fx-notes > li', fig)[Math.max(e.detail.step, 1) - 1].dataset.w);
    });
  }

  /* ---------- 三條工作流：要說的那幾句也能複製 ---------- */
  function flow() {
    if (!navigator.clipboard) return;
    $$('.post-content .gf q').forEach(function (q) { q.parentNode.appendChild(copier('gs-copy', q.textContent.trim(), '複製這句', {})); });
  }

  /* ---------- 圖 8：每一句都能複製 ---------- */
  function swap() {
    if (!navigator.clipboard) return;
    $$('#gs-swap [data-copy]').forEach(function (p) {
      p.parentNode.classList.add('has-copy');
      p.parentNode.appendChild(copier('ak-copy', p.textContent.trim(), '複製', $('#gs-swap')));
    });
  }

  function init() { map(); page(); guard(); swap(); flow(); }
  /* 要在 article-fx.js 建好各圖之前掛上 fx:step 監聽 */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
