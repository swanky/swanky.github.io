// page.js — 技術顧問線共用的小事：點了才開的影片、公開成果換圖、把這一頁的重點複製走。
(function () {
  'use strict';
  document.querySelectorAll('[data-tv]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || !window.HTMLDialogElement) return;
      e.preventDefault();
      var d = document.createElement('dialog'), f = document.createElement('iframe'), x = document.createElement('button');
      d.className = 'tvd'; x.type = 'button'; x.textContent = '關閉'; f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.tv + '?autoplay=1';
      f.title = (a.querySelector('b') || a).textContent; f.allow = 'autoplay; fullscreen; picture-in-picture'; f.allowFullscreen = true;
      x.onclick = function () { d.close(); }; d.onclick = function (ev) { if (ev.target === d) d.close(); }; d.onclose = function () { d.remove(); a.focus(); };
      d.append(x, f); document.body.appendChild(d); d.showModal();
    });
  });
  document.querySelectorAll('[data-show]').forEach(function (box) {
    var pics = box.querySelectorAll('.so__v img'), rows = box.querySelectorAll('li');
    function on(i) { rows.forEach(function (r, k) { r.classList.toggle('is-on', k === i); }); pics.forEach(function (p, k) { p.classList.toggle('is-on', k === i); }); }
    rows.forEach(function (r, i) { r.addEventListener('pointerenter', function () { on(i); }); r.addEventListener('focusin', function () { on(i); }); });
  });
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    var from = document.getElementById(b.dataset.copy), said = b.parentElement.querySelector('[role=status]'); b.hidden = false;
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(from.content ? from.content.textContent.trim() : from.textContent.trim()).then(function () { said.textContent = '已複製，貼到信裡或訊息裡就能轉給同事。'; }, function () { said.textContent = '這個瀏覽器不讓網頁複製，可以直接把網址傳給同事。'; });
      if (window.gtag) window.gtag('event', 'service_page_click', { service: b.dataset.service || '', cta_position: 'copy_summary', from_page: location.pathname });
    });
  });
}());
