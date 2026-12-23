/* 軟體工程學習區子頁：內文小字典、清單篩選與搜尋。沒有 JavaScript 時，名詞解釋仍列在頁面側欄，清單全部顯示。 */
(function () {
  'use strict';
  var AN = /[A-Za-z0-9]/;

  /* 內文第一次出現的名詞加底線，點了就在那句話後面解釋。名詞表取自同頁側欄，不另外下載 */
  function gloss(root) {
    var dict = {};
    document.querySelectorAll('.sel-words dl > div').forEach(function (d) {
      dict[d.querySelector('dt').textContent] = d.querySelector('dd').textContent;
    });
    var keys = Object.keys(dict).sort(function (a, b) { return b.length - a.length; });
    if (!keys.length) return;
    var rx = new RegExp(keys.map(function (x) {
      return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (AN.test(x.slice(-1)) ? '(?![A-Za-z0-9])' : x === '行程' ? '(?!式)' : '');
    }).join('|'));
    var seen = {};
    function put(btn, box) {
      for (var n = btn.nextSibling; n; n = n.nextSibling) {
        var m = n.nodeType === 3 && /[。；？！][」』）]*/.exec(n.data);
        if (m) {
          var j = m.index + m[0].length;
          if (j < n.data.length) n.splitText(j);
          n.after(box);
          return;
        }
      }
      btn.parentNode.append(box);
    }
    function mark(word) {
      var b = document.createElement('span'), box = null;
      b.className = 'gl';
      b.textContent = word;
      b.setAttribute('role', 'button');
      b.setAttribute('tabindex', '0');
      b.setAttribute('aria-expanded', 'false');
      function toggle() {
        if (box) { box.remove(); box = null; } else {
          box = document.createElement('span');
          box.className = 'gd';
          var h = document.createElement('b');
          h.textContent = word;
          box.append(h, '：' + dict[word]);
          put(b, box);
        }
        b.setAttribute('aria-expanded', String(!!box));
      }
      b.addEventListener('click', toggle);
      b.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
      });
      return b;
    }
    root.querySelectorAll('p, li').forEach(function (el) {
      if (el.closest('.sel-voice__src')) return;
      var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
      while (tw.nextNode()) if (!tw.currentNode.parentElement.closest('a, button, summary, .gl')) nodes.push(tw.currentNode);
      nodes.forEach(function (t) {
        var n = t;
        for (var guard = 0; guard < 20; guard++) {
          var off = 0, m, s = n.data;
          while ((m = rx.exec(s.slice(off))) && (seen[m[0]] || (AN.test(m[0][0]) && AN.test(s[off + m.index - 1] || '')))) off += m.index + m[0].length;
          if (!m) break;
          seen[m[0]] = 1;
          var r = n.splitText(off + m.index), rest = r.splitText(m[0].length);
          r.replaceWith(mark(m[0]));
          n = rest;
        }
      });
    });
  }
  document.querySelectorAll('[data-gloss]').forEach(gloss);

  /* 清單篩選：按鈕的 data-f 對應項目的 data-g（可用 | 放好幾個）；搜尋框比對文字 */
  document.querySelectorAll('[data-list]').forEach(function (box) {
    var items = [].slice.call(box.querySelectorAll('[data-g]')), btns = [].slice.call(box.querySelectorAll('[data-f]'));
    var input = box.querySelector('input[type="search"]'), count = box.querySelector('[data-count]'), now = '';
    if (!items.length) return;
    function draw() {
      var q = input ? input.value.trim().toLowerCase() : '', n = 0;
      items.forEach(function (it) {
        var ok = (!now || it.dataset.g.split('|').indexOf(now) > -1) && (!q || (it.dataset.s || it.textContent).toLowerCase().indexOf(q) > -1);
        it.hidden = !ok;
        if (ok) n++;
      });
      box.querySelectorAll('[data-group]').forEach(function (g) { g.hidden = !g.querySelector('[data-g]:not([hidden])'); });
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.f === now)); });
      if (count) count.textContent = n ? '目前 ' + n + ' ' + (count.dataset.unit || '則') : '找不到，換個字試試';
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { now = b.dataset.f; draw(); }); });
    if (input) input.addEventListener('input', draw);
    /* 很長的清單先收起較少用到的，按鈕或搜尋時才全部打開 */
    var long = box.querySelector('[data-short]');
    if (long) {
      var all = document.createElement('button');
      all.type = 'button';
      all.className = 'sei-all';
      all.textContent = '列出其餘 ' + long.querySelectorAll('.is-rest').length + ' 個';
      var open = function () { long.classList.remove('is-short'); all.remove(); };
      all.addEventListener('click', open);
      if (input) input.addEventListener('input', open);
      long.classList.add('is-short');
      long.after(all);
      if (/^#t\d/.test(location.hash)) open();
    }
    var tools = box.querySelector('.sel-tools');
    if (tools) tools.hidden = false;
    draw();
  });

  /* 你是哪一代：拉年份，告訴你對應哪一段 */
  document.querySelectorAll('[data-year]').forEach(function (box) {
    var inp = box.querySelector('input'), out = box.querySelector('output b'), msg = box.querySelector('p');
    var gens = [].slice.call(document.querySelectorAll('[data-gen]')).map(function (s) {
      var y = s.dataset.gen.match(/\d{4}/g) || [];
      return { el: s, a: +y[0], b: +y[1], name: s.querySelector('h2').textContent, met: s.dataset.met };
    }).filter(function (g) { return g.a; });
    function draw() {
      var y = +inp.value, hit = gens.filter(function (g) { return y >= g.a && y <= g.b; });
      if (!hit.length) hit = [y < gens[0].a ? gens[0] : gens[gens.length - 1]];
      out.textContent = y;
      msg.textContent = '';
      if (y < gens[0].a) msg.append('可以從最接近的一段讀起：');
      hit.forEach(function (g, i) {
        var a = document.createElement('a');
        a.href = '#' + g.el.id;
        a.textContent = g.name;
        msg.append(i ? '，也可以看 ' : '', a);
      });
      var s = document.createElement('span');
      s.textContent = '剛開始用電腦時遇到：' + hit[0].met;
      msg.append(s);
      gens.forEach(function (g) { g.el.classList.toggle('is-me', hit.indexOf(g) > -1); });
    }
    inp.addEventListener('input', draw);
    box.hidden = false;
    draw();
  });
})();
