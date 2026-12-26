/* article-kit.js：長文共用的小功能——替 .ak-say 加上複製鈕（樣式在 article-kit.css） */
(function () {
  'use strict';

  function add(box) {
    var line = box.querySelector('[data-copy]') || box.querySelector('p') || box;
    var text = line.textContent.replace(/\s+/g, ' ').trim();
    var b = document.createElement('button');
    var icon = document.createElement('i');
    var label = document.createElement('span');
    b.type = 'button';
    b.className = 'ak-copy';
    icon.className = 'bi bi-clipboard';
    icon.setAttribute('aria-hidden', 'true');
    label.textContent = '複製這句';
    b.appendChild(icon);
    b.appendChild(label);
    b.addEventListener('click', function () {
      navigator.clipboard.writeText(text).then(function () {
        label.textContent = '已複製';
        setTimeout(function () { label.textContent = '複製這句'; }, 1800);
      }, function () { label.textContent = '沒有複製成功，請手動選取'; });
    });
    box.appendChild(b);
  }

  function init() {
    if (!navigator.clipboard) return;
    document.documentElement.classList.add('ak-js');
    Array.prototype.forEach.call(document.querySelectorAll('.post-content .ak-say'), add);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
