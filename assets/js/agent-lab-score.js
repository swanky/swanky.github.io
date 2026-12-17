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
  return {
    confidence, hits, misses,
    hitLoss: hitLoss / 10000,
    missLoss: missLoss / 10000,
    market: marketSum / (rows.length * 100000000),
    fixed: (hits * hitLoss + misses * missLoss) / (rows.length * 10000),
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

function setupScore(panel) {
  const slider = panel.querySelector('#al-score-confidence');
  const entries = [...panel.querySelectorAll('[data-price][data-result]')];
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
    entries.forEach((entry, i) => {
      write(entry, '[data-fixed-loss]', (rows[i].result ? hitLoss : missLoss).toFixed(4));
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
  render();
  panel.querySelector('.als-controls').hidden = false;
}

if (typeof document !== 'undefined') document.querySelectorAll('.al-score').forEach(setupScore);
