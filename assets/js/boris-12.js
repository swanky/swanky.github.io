/* boris-12.js：〈Boris Cherny 的 12 個做法〉各圖的專用互動（步驟引擎在 article-fx.js） */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 圖 1：環狀線 ---------- */
  function map() {
    var fig = $('#b12-map');
    if (!fig) return;
    /* 各站在軌道上的位置（沿路徑的長度），順序＝工作先後 */
    var AT = { 0: 0, 6: 170, 7: 340, 8: 510, 1: 635.66, 2: 715.66, 3: 795.66, 4: 921.33, 5: 1091.33, 9: 1261.33, 10: 1431.33, 11: 1556.99, 12: 1716.99 };
    var track = $('#b12-track', fig);
    var cars = $$('.b12-car', fig);
    var rider = $('.b12-rider', fig);
    var stops = {};
    $$('.b12-stops > li', fig).forEach(function (li) { stops[li.dataset.st] = li; });
    var total = track.getTotalLength ? track.getTotalLength() : 0;
    var pos = 0, raf = 0, routeMode = false;

    function place(s) {
      if (!total) return;
      cars.forEach(function (car, i) {
        var at = ((s - (cars.length - 1 - i) * 29) % total + total) % total;
        var a = track.getPointAtLength(at), b = track.getPointAtLength((at + 1.5) % total);
        car.setAttribute('transform', 'translate(' + a.x.toFixed(2) + ' ' + a.y.toFixed(2) + ') rotate(' + (Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI).toFixed(1) + ')');
      });
    }
    function travel(target, instant) {
      cancelAnimationFrame(raf);
      var d = ((target - pos) % total + total) % total;
      if (routeMode && d > total / 2) d -= total;
      if (instant || !d) { pos = target; place(pos); return; }
      var from = pos, t0 = performance.now(), ms = Math.min(1900, 700 + Math.abs(d) * 1.1);
      (function tick(t) {
        var k = Math.min(1, Math.max(0, (t - t0) / ms));
        var e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        pos = from + d * e;
        place(pos);
        if (k < 1) raf = requestAnimationFrame(tick); else pos = ((target % total) + total) % total;
      })(t0);
    }
    var host = $('.b12-host', fig);
    function mark(st, instant) {
      Object.keys(stops).forEach(function (k) { stops[k].classList.toggle('is-now', k === String(st)); });
      travel((AT[st] || 0) - 36, instant); /* 車頭停在站牌前面，不被站牌蓋住 */
      if (host && stops[st]) {
        host.className = 'b12-host ' + (stops[st].className.match(/fx-\w+/) || ['fx-gold'])[0];
        $('.bi', host).className = $('.b12-label .bi', stops[st]).className;
        void host.offsetWidth;
        host.classList.add('is-hop');
      }
      if (rider && stops[st]) rider.style.transform = 'translateY(' + (stops[st].offsetTop - 23) + 'px)';
    }
    function route(name) {
      routeMode = name !== 'all';
      fig.classList.toggle('has-route', routeMode);
      $$('.b12-routes button', fig).forEach(function (b) {
        var on = b.dataset.route === name;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var list = $('.fx-notes[data-route="' + name + '"]', fig);
      var order = $$('li', list).map(function (li) { return li.dataset.st; });
      Object.keys(stops).forEach(function (k) {
        var i = order.indexOf(k);
        stops[k].classList.toggle('in-route', routeMode && i >= 0);
        if (routeMode && i >= 0) stops[k].dataset.ord = i + 1; else delete stops[k].dataset.ord;
      });
      if (fig.fx) fig.fx.use(list);
      else mark(order[0], true);
    }
    fig.addEventListener('fx:step', function (e) {
      var list = e.detail.fx.notes;
      var li = list && list.children[Math.max(e.detail.step, 1) - 1];
      if (li) mark(li.dataset.st, e.detail.step === 0 && !routeMode);
    });
    $$('.b12-routes button', fig).forEach(function (b) { b.addEventListener('click', function () { route(b.dataset.route); }); });
    window.addEventListener('resize', function () { var n = $('.b12-stops > li.is-now', fig); if (n) mark(n.dataset.st, true); });
    place(-36);
    pos = total - 36;
  }

  /* ---------- 圖 10：接上幾個工具，答案就不一樣 ---------- */
  function context() {
    var fig = $('#fig-context');
    if (!fig) return;
    var KEYS = ['mon', 'code', 'chat', 'data', 'doc'];
    var on = { mon: true, code: true, chat: true, data: true, doc: true };
    var box = $('.cx-end', fig), head = $('b', box), text = $('span', box);
    function answer() {
      var n = KEYS.filter(function (k) { return on[k]; }).length;
      if (!n) return ['guess', '只能猜', '可能是資料庫變慢、流量突然變大，或最近改了什麼。建議這三個方向都檢查看看。'];
      if (!on.mon && !on.code) return ['guess', '還是不知道慢在哪裡', '手上都是背景資料，看不到是哪一步變慢，也看不到改了什麼。'];
      if (!on.code) return ['guess', '知道慢在哪，不知道為什麼', '從下午 2:10 起，算運費那一步變慢。看不到程式碼，沒辦法往下查。'];
      if (!on.mon) return ['guess', '有嫌疑，沒有證據', '下午 2:05 有一筆運費改動很可疑。沒有監控，不能確定慢的就是它。'];
      if (!on.chat) return ['wrong', '聽起來合理，但是錯的', '原因是下午 2:05 那筆運費改動，建議整筆撤掉。（它不知道這筆改動在修離島運費，撤掉會把舊問題帶回來。）'];
      return ['good', '有憑據的結論', '原因是下午 2:05 那筆運費改動。不要整筆撤掉，離島運費會再算錯。改成一次查完整張訂單' +
        (on.data ? '，影響約 4% 的訂單，今天修好就行' : '') + (on.doc ? '，修到 1 秒內才算完成。' : '。')];
    }
    function draw() {
      var n = 0;
      KEYS.forEach(function (k) {
        if (on[k]) n++;
        $('button[data-src="' + k + '"]', fig).setAttribute('aria-pressed', on[k] ? 'true' : 'false');
        $('.cx-ev li[data-src="' + k + '"]', fig).classList.toggle('is-lit', !!on[k]);
      });
      $$('.cx-lv i', fig).forEach(function (i, x) { i.classList.toggle('is-lit', x < n); });
      var a = answer();
      box.dataset.tone = a[0];
      head.textContent = a[1];
      text.textContent = a[2];
    }
    fig.addEventListener('fx:step', function (e) {
      KEYS.forEach(function (k, i) { on[k] = i < e.detail.step - 1; });
      draw();
    });
    $$('.cx-src button', fig).forEach(function (b) {
      b.addEventListener('click', function () {
        if (fig.fx) fig.fx.pause(true);
        on[b.dataset.src] = !on[b.dataset.src];
        draw();
      });
    });
    draw();
  }

  /* ---------- 圖 15：代幣桶，真的可以按 ---------- */
  function bucket() {
    var fig = $('#fig-bucket');
    if (!fig) return;
    var MAX = 5, EVERY = 2000;
    var play = $('.bk-play', fig), btn = $('.bk-btn', fig), msg = $('.bk-msg', fig), bar = $('.bk-next u', fig), label = $('.bk-next span', fig);
    var coins = $$('.bk-tub i', fig), okN = $('.bk-sum .ok b', fig), noN = $('.bk-sum .no b', fig);
    var n = MAX, since = 0, ok = 0, no = 0, timer = 0, queue = [];
    function say(t, tone) { msg.textContent = t; msg.dataset.tone = tone || ''; }
    function draw() {
      coins.forEach(function (c, i) { c.classList.toggle('is-out', i >= n); });
      play.classList.toggle('is-empty', n === 0);
      okN.textContent = ok;
      noN.textContent = no;
      label.textContent = n >= MAX ? '滿了，不再補' : '補下一枚';
      bar.style.width = n >= MAX ? '0' : Math.min(100, (Date.now() - since) / EVERY * 100) + '%';
    }
    function tick() {
      if (n < MAX) {
        while (n < MAX && Date.now() - since >= EVERY) { n++; since += EVERY; if (n === 1) say('補進一枚，可以再按一次。', 'ok'); }
      }
      if (n >= MAX) { clearInterval(timer); timer = 0; }
      draw();
    }
    function press() {
      if (n > 0) {
        if (n === MAX) since = Date.now();
        n--; ok++;
        say(n ? '成功。桶子剩 ' + n + ' 枚。' : '成功。代幣用完了。', 'ok');
      } else {
        no++;
        say('點太快了，等下一枚補進來。', 'no');
      }
      if (!timer) timer = setInterval(tick, 100);
      draw();
    }
    function auto(times, gap) {
      for (var i = 0; i < times; i++) queue.push(setTimeout(function () {
        btn.classList.add('is-down');
        press();
        setTimeout(function () { btn.classList.remove('is-down'); }, 130);
      }, 350 + i * gap));
    }
    btn.addEventListener('click', function () {
      if (fig.fx) fig.fx.pause(true);
      queue.forEach(clearTimeout); queue = [];
      press();
    });
    fig.addEventListener('fx:step', function (e) {
      queue.forEach(clearTimeout); queue = [];
      var s = e.detail.step;
      if (s <= 2) { n = MAX; ok = 0; no = 0; say('桶子裡有 5 枚代幣，按一次用掉 1 枚。'); }
      if (s === 2) auto(5, 260);
      if (s === 3) { n = 0; ok = 5; no = 0; since = Date.now(); say('成功。代幣用完了。', 'ok'); auto(2, 420); }
      if (s === 4) { n = 0; ok = 5; no = 2; since = Date.now(); if (!timer) timer = setInterval(tick, 100); }
      if (s === 5) say('換你了，連按七次試試看。');
      draw();
    });
    draw();
  }

  /* ---------- 今天就能試：提示詞與指令加上「複製」 ---------- */
  function copy() {
    if (!navigator.clipboard) return;
    $$('.b12-try blockquote, .b12-try pre').forEach(function (box) {
      var text = box.innerText.trim();
      var b = document.createElement('button');
      var label = document.createElement('span');
      var icon = document.createElement('i');
      b.type = 'button';
      b.className = 'b12-copy';
      icon.className = 'bi bi-clipboard';
      icon.setAttribute('aria-hidden', 'true');
      label.textContent = '複製';
      b.appendChild(icon);
      b.appendChild(label);
      box.classList.add('b12-has-copy');
      box.appendChild(b);
      b.addEventListener('click', function () {
        navigator.clipboard.writeText(text).then(function () {
          label.textContent = '已複製';
          setTimeout(function () { label.textContent = '複製'; }, 1800);
        }, function () { label.textContent = '複製失敗，請手動選取'; });
      });
    });
  }

  /* 標題裡的人名不要拆成兩行 */
  function title() {
    var h = $('.article-header h1');
    if (h && !h.children.length) h.innerHTML = h.innerHTML.replace('Boris Cherny', '<span class="b12-nb">Boris Cherny</span>');
  }

  function init() { title(); map(); context(); bucket(); copy(); }
  /* 要在 article-fx.js 建好各圖之前掛上 fx:step 監聽 */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
