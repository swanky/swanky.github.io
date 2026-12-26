// flow.js — 「真正的問題通常不在提示詞」那段的示意動畫：寫程式變快之後，改動會堆在檢查前面。
// 速度是為了看清楚而設的（寫 1 或 3、檢查 1 或 3），不是量測數字；頁面上要寫明是示意。

// 一條產線（純計算，測試也用）：寫完的往檢查跑，前面有人就排隊。兩邊用同一種計時：沒用完的零頭留到下一輪，速度一樣時才不會越排越長
export function line([write, check]) {
  const q = { items: [], flash: 0, next: 0, gate: 0 }; const each = 0.95; const speed = 0.34;
  q.waiting = () => q.items.filter((a) => a.s === 1);
  q.step = (dt) => {
    q.next -= dt; q.gate -= dt; q.flash = Math.max(0, q.flash - dt * 3);
    if (q.next <= 0) { q.next += each / write; q.items.push({ x: 0, s: 0 }); }
    for (const a of q.items) if (a.s === 0) { a.x += speed * dt; if (a.x >= 0.44) { a.x = 0.44; a.s = 1; } } else if (a.s === 2) a.x += speed * dt;
    const wait = q.waiting(); if (q.gate <= 0 && wait.length) { wait[0].s = 2; wait[0].x = 0.5; q.gate = Math.max(q.gate, -dt) + each / check; q.flash = 1; }
    if (wait.length > 64) q.items.splice(q.items.indexOf(wait[wait.length - 1]), 1);
    q.items = q.items.filter((a) => a.x < 1.04);
  };
  return q;
}
// 正在檢查的那一件不算排隊
export const queueText = (n) => (n > 1 ? `排隊等檢查 ${n} 件` : '沒有人排隊');

const box = typeof document === 'undefined' ? null : document.getElementById('flow');
if (box) {
  const cv = box.querySelector('canvas'); const g = cv.getContext('2d'); const said = box.querySelector('[role=status]'); const bs = [...box.querySelectorAll('[data-flow]')]; const hold = box.querySelector('[data-hold]');
  const SAY = ['寫得完，也查得完，一件接一件交出去。', '寫程式快了三倍，交出去的還是一樣多。多出來的，全部排在檢查前面。', '檢查也跟上，多寫出來的才真的交得出去。'];
  const RATE = [[1, 1], [3, 1], [3, 3]]; const STAGE = ['寫程式', '檢查', '交付']; const still = matchMedia('(prefers-reduced-motion: reduce)').matches; const font = 'px Lato, "Noto Sans TC", sans-serif';
  let W = 0; let H = 0; let d = 1; let q; let last = 0; let on = false; let seen = false; let paused = still;
  const reset = (m, sec) => { q = line(RATE[m]); for (let i = 0; i < sec * 30; i++) q.step(1 / 30); };
  const fit = () => { const r = cv.getBoundingClientRect(); d = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; draw(); };
  const block = (x, y, w, h, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, 4); g.fill(); };
  function draw() {
    if (!W) return; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const tiny = W < 640; const b = tiny ? 13 : 20; const base = H * 0.74; const L = tiny ? 22 : 56; const X = (v) => L + (W - L * 2) * v;
    g.strokeStyle = 'rgba(143,163,208,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(0), base + b * 0.5 + 7); g.lineTo(X(1), base + b * 0.5 + 7); g.stroke();
    const wait = q.waiting(); const rows = tiny ? 6 : 8;
    for (const a of q.items) if (a.s !== 1) { g.globalAlpha = a.x < 0.03 ? a.x / 0.03 : a.x > 0.97 ? Math.max(0, (1.04 - a.x) / 0.07) : 1; block(X(a.x) - b / 2, base - b / 2, b, b, a.s === 2 ? '#fff' : '#5b9bff'); g.globalAlpha = 1; }
    wait.forEach((_, i) => block(X(0.44) - b / 2 - Math.floor(i / rows) * (b + 4), base - b / 2 - (i % rows) * (b + 4), b, b, i < 4 ? '#5b9bff' : i < 20 ? '#ffd98a' : '#ff9a62'));
    [0.06, 0.5, 0.94].forEach((v, i) => {
      const x = X(v); const h = tiny ? 88 : 132; const w = tiny ? 6 : 8; if (i < 2) { if (i) { g.shadowColor = '#fff'; g.shadowBlur = 20 * q.flash; } block(x - w / 2, base + b * 0.5 + 7 - h, w, h, i ? `rgba(255,255,255,${0.72 + 0.28 * q.flash})` : '#5b9bff'); g.shadowBlur = 0; }
      g.fillStyle = '#fff'; g.font = `700 ${tiny ? 16 : 19}${font}`; g.textAlign = i === 2 ? 'right' : 'center'; g.fillText(STAGE[i], i === 2 ? X(1) : x, base + b * 0.5 + (tiny ? 34 : 40));
    });
    const n = wait.length; g.textAlign = 'right'; g.font = `700 ${tiny ? 15 : 18}${font}`; g.fillStyle = n > 20 ? '#ff9a62' : n > 1 ? '#ffd98a' : '#b9c6e8'; g.fillText(queueText(n), X(0.44) + b / 2, tiny ? 30 : 42);
  }
  const loop = (now) => { on = false; const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; if (dt) q.step(dt); draw(); go(); };
  function go() { if (!on && seen && !paused && !document.hidden) { on = true; requestAnimationFrame(loop); } }
  bs.forEach((b) => b.addEventListener('click', () => { const m = +b.dataset.flow; bs.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); reset(m, still ? 11 : m === 1 ? 2 : 9); said.textContent = SAY[m]; draw(); }));
  if (still) hold.hidden = true; else { hold.hidden = false; hold.addEventListener('click', () => { paused = !paused; last = 0; hold.textContent = paused ? '繼續播放' : '暫停動畫'; go(); }); }
  reset(1, still ? 11 : 9); new ResizeObserver(fit).observe(cv); document.addEventListener('visibilitychange', () => { last = 0; go(); }); if (document.fonts) document.fonts.ready.then(draw);
  new IntersectionObserver((e) => { seen = e[0].isIntersecting; last = 0; go(); }).observe(cv);
}
