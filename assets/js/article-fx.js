/*
 * article-fx.js：文章內的步驟動畫圖
 *
 * 用法（樣式在 assets/css/article-fx.css）：
 *   <figure class="fx" data-dur="2800">
 *     <div class="fx-head"><span class="fx-no">圖 1</span><p class="fx-title">標題</p></div>
 *     <div class="fx-stage"> … </div>
 *     <ol class="fx-notes"><li>第一步的說明</li><li>第二步的說明</li></ol>
 *     <figcaption>來源與說明</figcaption>
 *   </figure>
 *
 * 步驟數＝.fx-notes 的 <li> 數。舞台裡的元素用這些屬性宣告何時出現：
 *   data-on="2"      從第 2 步開始亮（之前淡著；加 data-in="hide|up|pop|wipe|grow|draw" 換進場方式）
 *   data-off="4"     到第 4 步熄掉
 *   data-hot="2,3"   只在第 2、3 步加強調（is-hot）
 *   data-only="1-2"  只在第 1 到 2 步顯示
 *   data-count="0:89" 亮起時數字從 0 跑到 89（可加 data-decimals）
 *
 * 規則：畫好的樣子＝最後一步。沒有 JS、列印、系統設定「減少動態」時，直接顯示完整的圖和全部說明。
 * 看得到才播，離開畫面就停；每張圖都能暫停、重播、逐步看、放大。
 *
 * 「按了才動」：<html> 加上 fx-manual，捲到時只走第一步，後面等讀者自己按（長文、說明字多的圖用這個，才不會字還沒讀完圖就演完）。
 * 說明下方會多一排「上一步／再看一次／下一步」，標題列留「連續播放」和放大。左右方向鍵也可以換步。
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window)) return;
  if (!reduce.matches) root.classList.add('fx-js');

  var all = [];
  var manual = root.classList.contains('fx-manual');

  function range(spec) {
    var out = {};
    String(spec).split(',').forEach(function (part) {
      var ab = part.split('-').map(Number);
      for (var i = ab[0]; i <= (ab.length > 1 ? ab[1] : ab[0]); i++) out[i] = true;
    });
    return out;
  }

  function button(cls, icon, label, text) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'fx-btn ' + cls;
    b.setAttribute('aria-label', label);
    b.innerHTML = '<i class="bi ' + icon + '" aria-hidden="true"></i>' + (text ? '<span>' + text + '</span>' : '');
    return b;
  }

  function Fx(el) {
    this.el = el;
    this.title = (el.querySelector('.fx-title') || {}).textContent || '這張圖';
    this.stage = el.querySelector('.fx-stage');
    this.notes = el.querySelector('.fx-notes:not([hidden])');
    this.step = 0;
    this.playing = false;
    this.userPaused = false;
    this.done = false;
    this.inView = false;
    this.items = [];
    this.collect();
    this.toolbar();
    this.apply(0);
  }

  Fx.prototype.count = function () {
    return this.notes ? this.notes.children.length : Number(this.el.dataset.steps || 1);
  };

  Fx.prototype.collect = function () {
    var self = this;
    this.items = [];
    this.el.querySelectorAll('[data-on],[data-off],[data-hot],[data-only],[data-count]').forEach(function (n) {
      var d = n.dataset;
      self.items.push({
        n: n,
        on: d.on ? Number(d.on) : 0,
        off: d.off ? Number(d.off) : 0,
        hot: d.hot ? range(d.hot) : null,
        only: d.only ? range(d.only) : null,
        count: d.count ? d.count.split(':').map(Number) : null,
        dec: Number(d.decimals || 0),
        lit: false
      });
    });
  };

  Fx.prototype.toolbar = function () {
    var self = this;
    var head = this.el.querySelector('.fx-head');
    if (!head) return;
    var bar = document.createElement('div');
    bar.className = 'fx-bar';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', '「' + this.title + '」的播放控制');
    this.bPrev = button('fx-prev', 'bi-chevron-left', '上一步');
    this.pos = document.createElement('span');
    this.pos.className = 'fx-pos';
    this.bNext = button('fx-next', 'bi-chevron-right', '下一步');
    this.bPlay = button('fx-play', 'bi-pause-fill', '暫停', '暫停');
    this.bAgain = button('fx-again', 'bi-arrow-counterclockwise', '從頭播放', '重播');
    this.bZoom = button('fx-zoomer', 'bi-arrows-fullscreen', '放大這張圖', '放大');
    this.bPrev.addEventListener('click', function () { self.userGo(self.step - 1); });
    this.bNext.addEventListener('click', function () { self.userGo(self.step + 1); });
    this.bPlay.addEventListener('click', function () { self.playing ? self.pause(true) : self.play(true); });
    this.bAgain.addEventListener('click', function () { self.replay(); });
    this.bZoom.addEventListener('click', function () { zoom(self); });
    [this.bPrev, this.pos, this.bNext, this.bPlay, this.bAgain, this.bZoom].forEach(function (n) { bar.appendChild(n); });
    if (this.el.hasAttribute('data-nozoom')) this.bZoom.hidden = true;
    head.appendChild(bar);
    this.bar = bar;
    if (manual) this.stepBar();
  };

  /* 按了才動：說明下方的一排大按鈕 */
  Fx.prototype.stepBar = function () {
    var self = this;
    [this.bPrev, this.pos, this.bNext, this.bAgain].forEach(function (n) { n.hidden = true; });
    var bar = document.createElement('div');
    bar.className = 'fx-steps';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', '「' + this.title + '」一步一步看');
    this.sPrev = button('fx-s-prev', 'bi-chevron-left', '上一步', '上一步');
    this.sRedo = button('fx-s-redo', 'bi-arrow-counterclockwise', '再看一次這一步', '再看一次');
    this.sNext = button('fx-s-next', 'bi-chevron-right', '下一步', '下一步');
    this.sPrev.addEventListener('click', function () { self.userGo(self.step - 1); });
    this.sRedo.addEventListener('click', function () { self.redo(); });
    this.sNext.addEventListener('click', function () { self.userGo(self.step >= self.count() ? 1 : self.step + 1); });
    [this.sPrev, this.sRedo, this.sNext].forEach(function (n) { bar.appendChild(n); });
    var after = Array.prototype.slice.call(this.el.querySelectorAll('.fx-notes')).pop() || this.stage;
    after.after(bar);
    this.el.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d || e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      e.preventDefault();
      self.userGo(self.step + d);
    });
  };

  /* 把這一步從頭再演一次 */
  Fx.prototype.redo = function () {
    var step = Math.max(1, this.step);
    this.apply(step - 1);
    void this.el.offsetWidth;
    this.userGo(step);
  };

  /* 換一份步驟說明（例如全貌圖切換路線） */
  Fx.prototype.use = function (list) {
    this.el.querySelectorAll('.fx-notes').forEach(function (o) { o.hidden = o !== list; });
    this.notes = list;
    if (!manual) { this.replay(); return; }
    this.apply(0);
    void this.el.offsetWidth;
    this.userGo(1);
  };

  Fx.prototype.apply = function (step) {
    var self = this;
    var prev = this.step;
    var n = this.count();
    this.step = step;
    this.el.dataset.step = step;
    this.items.forEach(function (it) {
      var on = (!it.on || step >= it.on) && (!it.off || step < it.off);
      if (it.on || it.off) it.n.classList.toggle('is-on', on);
      if (it.hot) it.n.classList.toggle('is-hot', !!it.hot[step]);
      if (it.only) it.n.classList.toggle('is-shown', !!it.only[step]);
      if (it.count) {
        if (on && !it.lit) self.roll(it);
        if (!on) it.n.textContent = it.count[0].toFixed(it.dec);
      }
      it.lit = on;
    });
    if (this.notes) {
      Array.prototype.forEach.call(this.notes.children, function (li, i) {
        var cur = i === Math.max(step, 1) - 1;
        li.classList.toggle('is-current', cur);
        li.setAttribute('aria-hidden', cur ? 'false' : 'true');
        li.querySelectorAll('a').forEach(function (a) { a.tabIndex = cur ? 0 : -1; });
      });
    }
    if (this.pos) this.pos.textContent = Math.max(step, 1) + ' / ' + n;
    if (this.bPrev) this.bPrev.disabled = step <= 1;
    if (this.bNext) this.bNext.disabled = step >= n;
    if (this.sNext) {
      var last = step >= n, at = Math.max(step, 1);
      if (step <= 1 && document.activeElement === this.sPrev) this.sNext.focus({ preventScroll: true }); /* 按鈕一停用就會失去焦點，方向鍵也跟著失效 */
      this.sPrev.disabled = step <= 1;
      this.sNext.classList.toggle('is-last', last);
      this.sNext.setAttribute('aria-label', last ? '看完了，從頭再看' : '下一步，第 ' + (at + 1) + ' 步，共 ' + n + ' 步');
      this.sNext.innerHTML = last
        ? '<span>從頭再看</span><i class="bi bi-skip-start-fill" aria-hidden="true"></i>'
        : '<span>下一步</span><small>' + (at + 1) + '／' + n + '</small><i class="bi bi-chevron-right" aria-hidden="true"></i>';
    }
    this.el.dispatchEvent(new CustomEvent('fx:step', { detail: { step: step, prev: prev, count: n, fx: this } }));
  };

  Fx.prototype.roll = function (it) {
    var a = it.count[0], b = it.count[1], t0 = performance.now(), ms = 1100;
    cancelAnimationFrame(it.raf);
    it.lit = true;
    (function tick(t) {
      if (!it.lit) return;
      var k = Math.min(1, Math.max(0, (t - t0) / ms));
      it.n.textContent = (a + (b - a) * (1 - Math.pow(1 - k, 3))).toFixed(it.dec);
      if (k < 1) it.raf = requestAnimationFrame(tick);
    })(t0);
  };

  Fx.prototype.dur = function () {
    var li = this.notes && this.notes.children[Math.max(this.step, 1) - 1];
    return Number((li && li.dataset.ms) || this.el.dataset.dur || 3200);
  };

  Fx.prototype.schedule = function (ms) {
    var self = this;
    clearTimeout(this.timer);
    this.left = ms;
    this.started = performance.now();
    this.el.style.setProperty('--fx-ms', this.dur() + 'ms');
    this.timer = setTimeout(function () { self.tick(); }, ms);
  };

  Fx.prototype.tick = function () {
    if (this.step >= this.count()) {
      this.playing = false;
      this.done = true;
      this.sync();
      return;
    }
    this.apply(this.step + 1);
    this.schedule(this.dur());
  };

  Fx.prototype.play = function (byUser) {
    if (byUser) this.userPaused = false;
    if (this.playing) return;
    if (this.done || this.step >= this.count()) {
      this.done = false;
      this.apply(0);
    }
    this.playing = true;
    this.sync();
    if (this.step === 0) {
      var self = this;
      clearTimeout(this.timer);
      this.timer = setTimeout(function () { self.tick(); }, 260);
      this.left = 260;
      this.started = performance.now();
    } else {
      this.schedule(this.left > 0 ? this.left : this.dur());
    }
  };

  Fx.prototype.pause = function (byUser) {
    if (byUser) this.userPaused = true;
    if (!this.playing) return;
    clearTimeout(this.timer);
    this.left = Math.max(300, (this.left || 0) - (performance.now() - (this.started || 0)));
    this.playing = false;
    this.sync();
  };

  Fx.prototype.replay = function () {
    clearTimeout(this.timer);
    this.userPaused = false;
    this.done = false;
    this.playing = false;
    this.left = 0;
    this.apply(0);
    /* 先回到空白狀態再播，CSS 轉場才會重新跑 */
    void this.el.offsetWidth;
    this.play(true);
  };

  Fx.prototype.userGo = function (step) {
    var n = this.count();
    step = Math.max(1, Math.min(n, step));
    clearTimeout(this.timer);
    this.playing = false;
    this.userPaused = true;
    this.left = 0;
    this.done = step >= n;
    this.apply(step);
    this.sync();
  };

  Fx.prototype.sync = function () {
    this.el.classList.toggle('is-playing', this.playing);
    this.el.classList.toggle('is-paused', !this.playing && !this.done);
    this.el.classList.toggle('is-done', this.done);
    if (!this.bPlay) return;
    var label = this.playing ? '暫停' : manual ? '連續播放' : '播放';
    this.bPlay.setAttribute('aria-label', label);
    this.bPlay.innerHTML = '<i class="bi ' + (this.playing ? 'bi-pause-fill' : 'bi-play-fill') + '" aria-hidden="true"></i><span>' + label + '</span>';
  };

  /* ---------- 放大：把整張圖搬進 dialog，關掉再放回原位 ---------- */
  var dlg;
  function zoom(fx) {
    if (!window.HTMLDialogElement) return;
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.className = 'fx-dialog';
      dlg.setAttribute('aria-label', '放大檢視');
      var x = button('fx-close', 'bi-fullscreen-exit', '關閉放大檢視', '關閉');
      x.addEventListener('click', function () { dlg.close(); });
      dlg.appendChild(x);
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener('close', function () {
        var cur = dlg.fx;
        if (!cur) return;
        cur.el.style.zoom = '';
        cur.hold.replaceWith(cur.el);
        root.classList.remove('fx-locked');
        window.scrollTo({ top: cur.scrollY, behavior: 'instant' }); /* 站上有平滑捲動，這裡要直接回原位 */
        cur.bZoom.focus({ preventScroll: true });
        dlg.fx = null;
      });
      document.body.appendChild(dlg);
    }
    var box = fx.el.getBoundingClientRect();
    fx.scrollY = window.scrollY;
    fx.hold = document.createElement('div');
    fx.hold.style.height = box.height + 'px';
    fx.el.replaceWith(fx.hold);
    dlg.appendChild(fx.el);
    dlg.fx = fx;
    root.classList.add('fx-locked');
    dlg.showModal();
    var k = Math.min((window.innerWidth - 48) / box.width, (window.innerHeight - 84) / box.height);
    fx.el.style.width = '';
    fx.el.style.zoom = Math.max(1, Math.min(2, k)).toFixed(3);
  }

  function init() {
    document.querySelectorAll('figure.fx').forEach(function (el) {
      if (el.fx || el.hasAttribute('data-plain')) return; /* data-plain：只要外框，互動由那張圖自己處理 */
      el.fx = new Fx(el);
      all.push(el.fx);
    });
    /* 兩條線：只要露出一點就讓動畫動得起來；到了畫面中段才自動開播，離開中段就停 */
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle('is-inview', e.isIntersecting); });
    });
    var mid = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var fx = e.target.fx;
        fx.inView = e.isIntersecting;
        if (!e.isIntersecting) { fx.pause(); return; }
        if (!manual) { if (!fx.userPaused && !fx.done) fx.play(); return; }
        if (!fx.step) fx.userGo(1); /* 第一次看到：只走第一步，等讀者按 */
      });
    }, { rootMargin: '-24% 0px -26% 0px' });
    all.forEach(function (fx) { seen.observe(fx.el); mid.observe(fx.el); });
    window.addEventListener('beforeprint', function () { root.classList.remove('fx-js'); });
    window.addEventListener('afterprint', function () { if (!reduce.matches) root.classList.add('fx-js'); });
    document.dispatchEvent(new CustomEvent('fx:ready'));
  }

  window.ArticleFx = { all: all, reduced: function () { return !root.classList.contains('fx-js'); } };

  if (reduce.matches) return; /* 減少動態：保留完整靜態圖與全部文字說明 */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
