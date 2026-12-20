/* 古典小說通用閱讀器：字級記憶、米紙模式、閱讀進度、續讀記憶、左右鍵換回。
 *
 * 行為刻意與金瓶梅原文書房一致（assets/js/jinpingmei-reader.js 為其原型），
 * 差別在 localStorage 鍵依 book_id 分開——不同作品的閱讀位置互不干擾，
 * 但字級與米紙模式是跨作品偏好，用共用鍵。
 *
 * 兩份閱讀器 JS 的收斂條件見 docs/novel-platform/architecture.md §5。
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var reader = document.querySelector('.bk-reader');
  var bookId = (reader && reader.dataset.book) || (document.body && document.body.dataset.book) || 'book';

  function store(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* 私密模式 */ } }
  function load(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }

  // ── 續讀記憶（每本書一組）：記讀到哪一篇、捲到哪；讀過 70% 列入已讀 ──
  var POS_KEY = 'bk-pos-' + bookId;
  var SET_KEY = 'bk-read-' + bookId;
  var posTimer = null;
  var markedRead = false;

  function currentPct() {
    var max = root.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, window.scrollY / max) : 0;
  }

  // 以閱讀列下方第一個可見段落定位，改字級或開關批語之後仍能回到原句附近。
  var paragraphs = reader ? reader.querySelectorAll('p[id^="p-"]') : [];
  function paragraphMark() {
    var low = 0, high = paragraphs.length;
    while (low < high) {
      var mid = Math.floor((low + high) / 2);
      if (paragraphs[mid].getBoundingClientRect().bottom < 132) low = mid + 1;
      else high = mid;
    }
    // 遇到段落間的批語，記住對應的上一段。回來時即使收起批語仍有落點。
    if (low && (!paragraphs[low] || paragraphs[low].getBoundingClientRect().top > 150)) low--;
    if (!paragraphs[low]) return null;
    var rect = paragraphs[low].getBoundingClientRect();
    if (rect.top > 150 || !rect.height || rect.bottom < 0 && low === paragraphs.length - 1) return null;
    return { id: paragraphs[low].id, fraction: Math.min(1, Math.max(0, (132 - rect.top) / rect.height)) };
  }
  function savePos() {
    var head = document.querySelector('.bk-reader-head');
    if (!head || !reader || reader.hasAttribute('data-peek')) return;
    var h1 = head.querySelector('h1');
    var pct = currentPct();
    store(POS_KEY, {
      url: location.pathname,
      paragraph: paragraphMark(),
      label: (reader.dataset.edition ? reader.dataset.edition + '・' : '') +
        (h1 ? h1.childNodes[0].textContent.trim() : ''),
      pct: Math.round(pct * 1000) / 1000,
      t: Date.now()
    });
    if (!markedRead && pct >= 0.7) {
      markedRead = true;
      var set = load(SET_KEY);
      if (!Array.isArray(set)) set = [];
      if (set.indexOf(location.pathname) === -1) { set.push(location.pathname); store(SET_KEY, set); }
    }
  }

  if (reader) {
    var prevPos = load(POS_KEY); // 先取舊值，savePos 會覆寫
    window.addEventListener('scroll', function () {
      if (posTimer) clearTimeout(posTimer);
      posTimer = setTimeout(savePos, 300);
    }, { passive: true });
    window.addEventListener('pagehide', function () {
      clearTimeout(posTimer);
      savePos();
    });
    savePos();
    // 從目錄「接著上次讀」進來（#continue）：等版面穩定後跳回上次位置
    if (location.hash === '#continue' && prevPos && prevPos.url === location.pathname && prevPos.pct > 0.02) {
      window.addEventListener('load', function () {
        setTimeout(function () {
          var mark = prevPos.paragraph;
          var p = mark && document.getElementById(mark.id);
          if (p && reader.contains(p) && p.matches('p[id^="p-"]') && Number.isFinite(mark.fraction) && mark.fraction >= 0 && mark.fraction <= 1) {
            var rect = p.getBoundingClientRect();
            window.scrollBy({ top: rect.top + mark.fraction * rect.height - 132, behavior: 'instant' });
          } else {
            window.scrollTo({ top: prevPos.pct * (root.scrollHeight - window.innerHeight), behavior: 'instant' });
          }
          reader.dispatchEvent(new Event('book-resumed'));
          savePos();
        }, 60);
      });
    }
  }

  // ── 目錄頁：續讀入口與已讀標記 ──
  var resume = document.querySelector('[data-resume]');
  function syncResume() {
    var pos = load(POS_KEY);
    if (pos && typeof pos.url === 'string' && pos.url.startsWith('/' + bookId + '/text/') &&
        !/[?#\\]|\.\./.test(pos.url)) {
      var a = resume.querySelector('a');
      a.setAttribute('href', pos.url + '#continue');
      a.querySelector('[data-resume-label]').textContent = pos.label || '上次讀到的地方';
      resume.hidden = false;
    } else {
      resume.hidden = true;
    }
  }
  if (resume) {
    syncResume();
    window.addEventListener('pageshow', syncResume);
  }
  var readSet = load(SET_KEY);
  if (Array.isArray(readSet) && readSet.length) {
    document.querySelectorAll('.bk-chapter-list a').forEach(function (a) {
      if (readSet.indexOf(new URL(a.href, location.href).pathname) !== -1) a.parentNode.classList.add('is-read');
    });
  }

  // ── 字級（跨作品共用偏好）──
  var SIZE_KEY = 'bk-reader-size';
  var saved = null;
  try { saved = localStorage.getItem(SIZE_KEY); } catch (e) { /* 私密模式 */ }
  if (saved === 's' || saved === 'l') root.setAttribute('data-reader-size', saved);
  var buttons = document.querySelectorAll('.bk-sizer button');
  function syncButtons() {
    var cur = root.getAttribute('data-reader-size') || 'm';
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.size === cur)); });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var size = b.dataset.size;
      if (size === 'm') root.removeAttribute('data-reader-size');
      else root.setAttribute('data-reader-size', size);
      try { localStorage.setItem(SIZE_KEY, size); } catch (e) { /* 忽略 */ }
      syncButtons();
    });
  });
  syncButtons();

  // ── 米紙模式（跨作品共用偏好；class 由 layout head 的防閃爍腳本先行套用）──
  var paperBtn = document.querySelector('[data-paper-toggle]');
  if (paperBtn) {
    paperBtn.hidden = false;
    var syncPaper = function () { paperBtn.setAttribute('aria-pressed', String(root.classList.contains('bk-paper'))); };
    paperBtn.addEventListener('click', function () {
      root.classList.toggle('bk-paper');
      try { localStorage.setItem('bk-paper', root.classList.contains('bk-paper') ? '1' : '0'); } catch (e) { /* 忽略 */ }
      syncPaper();
    });
    syncPaper();
  }

  // ── 抄本批語顯示／隱藏（只有庚辰本這類帶批語的底本會出現這個鈕）──
  //    預設顯示：這個底本的存在理由就是脂評，預設藏起來等於白做。
  //    關掉的狀態記在瀏覽器（鍵 bk-ann，'0'＝關），class 由 head 的防閃爍腳本先行套用；
  //    沒有 JavaScript 時一律顯示，內容不會因此消失。
  var annBtn = document.querySelector('[data-ann-toggle]');
  if (annBtn) {
    var syncAnn = function () {
      var off = root.classList.contains('bk-ann-off');
      annBtn.setAttribute('aria-pressed', String(!off));
      annBtn.classList.toggle('is-off', off);
      annBtn.title = off ? '目前不顯示批語，按一下顯示' : '目前顯示批語，按一下隱藏';
    };
    annBtn.addEventListener('click', function () {
      root.classList.toggle('bk-ann-off');
      try { localStorage.setItem('bk-ann', root.classList.contains('bk-ann-off') ? '0' : '1'); } catch (e) { /* 忽略 */ }
      syncAnn();
    });
    // 分享的批語要能直達。這次暫時展開，不改寫平常的閱讀偏好。
    function revealNote() {
      var note = document.getElementById(location.hash.slice(1));
      if (!note || !note.classList.contains('bk-ann-item')) return;
      root.classList.remove('bk-ann-off');
      var fold = note.closest('details');
      if (fold) fold.open = true;
      syncAnn();
      note.scrollIntoView({ block: 'start' });
    }
    syncAnn();
    window.addEventListener('hashchange', revealNote);
    if (location.hash) window.addEventListener('load', revealNote);
  }

  // ── 閱讀進度條 ──
  var bar = document.querySelector('[data-progress]');
  if (bar) {
    var ticking = false;
    var update = function () {
      var max = root.scrollHeight - window.innerHeight;
      bar.style.width = max > 0 ? (Math.min(1, window.scrollY / max) * 100).toFixed(2) + '%' : '0%';
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  // ── 左右鍵換回（輸入框聚焦時不攔截）──
  var nav = document.querySelector('.bk-reader[data-prev], .bk-reader[data-next]');
  if (nav) {
    document.addEventListener('keydown', function (e) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      var t = e.target;
      if (t && (t.matches('input,select,textarea') || t.isContentEditable)) return;
      var url = e.key === 'ArrowLeft' ? nav.dataset.prev : (e.key === 'ArrowRight' ? nav.dataset.next : '');
      if (url) window.location.href = url;
    });
  }
}());
