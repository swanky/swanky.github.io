// price 以萬分之一記錄，滑桿的 confidence 則是整數百分比。
// 先把所有平方誤差以整數累加，避免用畫面上四捨五入的單題失分算平均。
export function compareForecasts(rows, confidence) {
  if (!rows.length || !Number.isInteger(confidence) || confidence < 0 || confidence > 100) {
    throw new RangeError('需要至少一題和 0 到 100 之間的整數百分比');
  }
  let hits = 0;
  let marketSum = 0;
  for (const { price, result } of rows) {
    if (!Number.isInteger(price) || price < 0 || price > 10000 || (result !== 0 && result !== 1)) {
      throw new RangeError('題目缺少有效的價格或結果');
    }
    hits += result;
    marketSum += (price - result * 10000) ** 2;
  }
  const misses = rows.length - hits;
  const hitLoss = (100 - confidence) ** 2;
  const missLoss = confidence ** 2;
  const fixedSum = hits * hitLoss + misses * missLoss;
  return {
    confidence, hits, misses,
    hitLoss: hitLoss / 10000,
    missLoss: missLoss / 10000,
    market: marketSum / (rows.length * 100000000),
    fixed: fixedSum / (rows.length * 10000),
    fixedMissShare: fixedSum ? misses * missLoss / fixedSum : 0,
  };
}

function explain({ confidence, hits, misses, market, fixed }) {
  let reason;
  if (confidence === 80) reason = '報八成時，沒中一題的失分抵得過命中十六題。';
  else if (confidence === 50) reason = '報五五波，兩種結果離 0.5 一樣遠，每一題都失 0.25 分。';
  else if (confidence === 100) reason = `報十成，命中的 ${hits} 題不失分，沒中的 ${misses} 題各失 1 分。`;
  else if (confidence < 50) reason = '你認為名單上的人比較可能落敗。名單沒換，但拿第一的人反而讓你失分更多。';
  else reason = '把握越大，命中時失分越少，沒中時失分也越重。';
  const lower = market < fixed ? '市場逐題估' : '每題報同樣把握';
  return `${reason}這一輪，${lower}的平均失分較低。`;
}

function setupNight(panel) {
  const controls = panel.querySelector('.als-time');
  const cursor = panel.querySelector('.als-cursor');
  const previous = controls.querySelector('[data-prev]');
  const next = controls.querySelector('[data-next]');
  const select = controls.querySelector('select');
  const rows = panel.querySelector('.als-prices tbody').rows;
  const readings = controls.querySelectorAll('[data-price-at]');
  function showTime() {
    const index = select.selectedIndex;
    const [hour, minute] = select.value.split(':').map(Number);
    // 原圖從 16:00 至次日 02:00，九個可查的時間點並非等距。
    cursor.style.left = ((hour - 16) * 60 + minute) / 600 * 100 + '%';
    controls.querySelector('[data-time]').textContent = select.value;
    readings.forEach((node, i) => { node.textContent = rows[index].cells[i + 1].textContent; });
    previous.disabled = index === 0;
    next.disabled = index === rows.length - 1;
  }
  select.addEventListener('change', showTime);
  previous.addEventListener('click', () => { select.selectedIndex--; showTime(); });
  next.addEventListener('click', () => { select.selectedIndex++; showTime(); });
  showTime();
  cursor.hidden = controls.hidden = false;
}

function setupScore(panel) {
  const slider = panel.querySelector('#al-score-confidence');
  const entries = [...panel.querySelectorAll('[data-price][data-result]')];
  const comparisons = panel.querySelectorAll('[data-result]');
  const rows = entries.map(({ dataset }) => ({
    price: Number(dataset.price),
    result: Number(dataset.result),
  }));
  function write(root, selector, value) {
    for (const node of root.querySelectorAll(selector)) node.textContent = value;
  }
  function render() {
    const scores = compareForecasts(rows, slider.valueAsNumber);
    const { confidence, market, fixed, hitLoss, missLoss } = scores;
    slider.setAttribute('aria-valuetext', confidence + '%');
    write(panel, '[data-percent]', confidence + '%');
    write(panel, '[data-probability]', (confidence / 100).toFixed(2));
    write(panel, '[data-market-mean]', market.toFixed(4));
    write(panel, '[data-fixed-mean]', fixed.toFixed(4));
    write(panel, '[data-hit-loss]', hitLoss);
    write(panel, '[data-miss-loss]', missLoss);
    write(panel, '[data-fixed-share]', (scores.fixedMissShare * 100).toFixed(1) + '%');
    comparisons.forEach(entry => {
      const loss = entry.dataset.result === '1' ? hitLoss : missLoss;
      write(entry, '[data-fixed-loss]', loss.toFixed(4));
      entry.querySelector('[data-fixed-bar]').style.width = loss * 100 + '%';
    });
    write(panel, '#als-tip', explain(scores));
    return scores;
  }
  function change() {
    panel.dispatchEvent(new CustomEvent('al-score-change', { bubbles: true, detail: render() }));
  }
  slider.addEventListener('input', change);
  for (const button of panel.querySelectorAll('button[data-confidence]')) {
    button.addEventListener('click', () => {
      slider.value = button.dataset.confidence;
      change();
    });
  }
  for (const link of panel.querySelectorAll('a[data-area]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const row = document.getElementById('als-' + link.dataset.area)?.closest('details');
      if (!row) return;
      event.preventDefault();
      row.closest('.als-fold').open = true;
      row.open = true;
      row.querySelector('summary').focus({ preventScroll: true });
      row.scrollIntoView({ block: 'center' });
    });
  }
  render();
  panel.querySelector('.als-controls').hidden = false;
  setupNight(panel);
}

if (typeof document !== 'undefined') document.querySelectorAll('.al-score').forEach(setupScore);
