// 出生資料表單：驗證規則、白話訊息、GA 參數（不得帶入使用者輸入）、地點輸入容錯、欄位旁錯誤提示的顯示與收起。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  validateBirthInput, errorMessage, validationEventParams, ERROR_FIELDS, ERROR_TYPES,
} from '../../assets/js/human-design/hd-form-validate.js';
import { matchCity, searchCities } from '../../assets/js/human-design/hd-cities.js';
import { isOfferSeen, OFFER_THRESHOLDS } from '../../assets/js/human-design/hd-offer-visibility.js';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const OK_INPUT = { year: 1990, month: 1, day: 15, hour: 12, minute: 0 };

test('validateBirthInput：資料齊全不報錯；錯誤依畫面順序（日期→時間→地點）', () => {
  assert.deepEqual(validateBirthInput({ input: OK_INPUT, tzResolved: 'Asia/Taipei', cityText: '台北市' }), []);
  const errs = validateBirthInput({ input: { year: 0, month: 0, day: 0, hour: 25, minute: 0 }, tzResolved: null, cityText: '' });
  assert.deepEqual(errs.map((e) => `${e.field}:${e.type}`), ['birth_date:required', 'birth_time:invalid', 'birthplace:required']);
});

test('validateBirthInput：地點空白算 required、有字但對不到算 unmatched；時間不確定時不檢查時分', () => {
  assert.equal(validateBirthInput({ input: OK_INPUT, tzResolved: null, cityText: '   ' })[0].type, 'required');
  assert.equal(validateBirthInput({ input: OK_INPUT, tzResolved: null, cityText: '亞特蘭提斯' })[0].type, 'unmatched');
  assert.deepEqual(validateBirthInput({ input: { ...OK_INPUT, hour: NaN }, unknownTime: true, tzResolved: 'Asia/Taipei' }), []);
  assert.equal(validateBirthInput({ input: { ...OK_INPUT, month: 2, day: 30 }, tzResolved: 'Asia/Taipei' })[0].type, 'invalid');
});

test('errorMessage：白話說明怎麼改，帶入該頁的選項名稱；過長輸入截斷', () => {
  const m = errorMessage({ field: 'birthplace', type: 'unmatched' }, { typed: '火星基地', manualHint: '手動時區與稱呼' });
  assert.match(m, /找不到「火星基地」/);
  assert.match(m, /「手動時區與稱呼」/);
  assert.match(errorMessage({ field: 'birthplace', type: 'required' }), /從跳出來的清單點一下/);
  const long = errorMessage({ field: 'birthplace', type: 'unmatched' }, { typed: 'x'.repeat(60) });
  assert.ok(!long.includes('x'.repeat(21)));
  assert.match(errorMessage({ field: 'birth_time', type: 'invalid' }, { unknownHint: '我不知道確切出生時間' }), /「我不知道確切出生時間」/);
});

test('validationEventParams：只送固定列舉與計數，第一個錯誤為主、帶總數與第幾次', () => {
  const errors = [{ field: 'birth_date', type: 'required' }, { field: 'birthplace', type: 'unmatched' }];
  const p = validationEventParams(errors, { attempt: 3, person: 'b' });
  assert.deepEqual(p, {
    error_field: 'birth_date', error_type: 'required', error_count: 2, attempt: 3,
    field: 'birth_date', reason: 'required', error_person: 'b',
  });
  // 舊參數相容：地點仍是 birthplace＋empty／unmatched
  assert.equal(validationEventParams([{ field: 'birthplace', type: 'required' }]).reason, 'empty');
  assert.equal(validationEventParams([{ field: 'birthplace', type: 'unmatched' }]).reason, 'unmatched');
  // 列舉外的值一律收斂成 other，人名／城市等字串不可能混進去
  const weird = validationEventParams([{ field: '台北市大安區', type: '1990-01-15' }], { person: '王小明', attempt: '12:30' });
  assert.equal(weird.error_field, 'other');
  assert.equal(weird.error_type, 'other');
  assert.equal(weird.error_person, undefined);
  assert.equal(weird.attempt, 1); // 非數字一律退回 1
  for (const v of Object.values(weird)) assert.ok(typeof v === 'number' || ['other', 'birthplace'].includes(v) || ERROR_FIELDS.includes(v) || ERROR_TYPES.includes(v), String(v));
  assert.equal(validationEventParams([]), null);
});

test('GA 呼叫原始碼：hd_form_validation_error 不帶任何使用者輸入', () => {
  for (const file of ['assets/js/human-design/hd-ui.js', 'assets/js/human-design/hd-composite-ui.js']) {
    const src = read(file);
    const calls = src.split('\n').filter((line) => line.includes("'hd_form_validation_error'"));
    assert.ok(calls.length >= 1, file);
    for (const line of calls) {
      assert.match(line, /\.\.\.params/, `${file} 應經 validationEventParams 組參數`);
      assert.doesNotMatch(line, /typed|cityText|\.value|input\b|name/, `${file}: ${line.trim()}`);
    }
  }
});

test('地點輸入容錯：全形、多餘空白、常見分隔符號、句點', () => {
  assert.equal(matchCity('Ｔｏｋｙｏ').zh, '東京');
  assert.equal(matchCity('　台北　').zh, '台北市');
  assert.equal(matchCity('Tokyo, Japan').zh, '東京');
  assert.equal(matchCity('東京，日本').zh, '東京');
  assert.equal(matchCity('日本、大阪').zh, '大阪');
  assert.equal(matchCity('高雄／台灣').zh, '高雄市');
  assert.equal(matchCity('Washington DC').zh, '華盛頓特區');
  assert.ok(searchCities('ｔａｉｐｅｉ').some((c) => c.zh === '台北市'));
  assert.equal(matchCity('台北市, 台灣').zh, '台北市');
  assert.equal(matchCity('New York, USA').zh, '紐約');
  // 矛盾或模糊的仍不猜
  assert.equal(matchCity('Tokyo, 台灣'), null);
  assert.equal(matchCity('san, francisco?'), null);
  assert.equal(matchCity(', ,'), null);
});

test('分段容錯不得靜默用錯時區：同名異地、認不得的段落、國家對不上一律 null', () => {
  for (const q of ['Paris, Texas', 'London, Ontario', 'Moscow, Idaho', 'Athens, Georgia', 'Melbourne, Florida', 'Berlin; NH', 'Melbourne, USA', 'Tokyo, Korea']) {
    assert.equal(matchCity(q), null, q);
  }
});

test('分段矛盾輸入不採第一段：正反順序都回 null', () => {
  for (const [a, b] of [['台北', '東京'], ['高雄路', '首爾'], ['台北市大安區', 'Osaka'], ['London', 'Paris']]) {
    assert.equal(matchCity(`${a}, ${b}`), null, `${a}, ${b}`);
    assert.equal(matchCity(`${b}, ${a}`), null, `${b}, ${a}`);
  }
});

// ---- 欄位旁錯誤提示：極簡假 DOM（只實作 hd-form.js 用到的部分）----
function fakeEl(id, doc) {
  const attrs = {};
  const handlers = {};
  const classes = new Set();
  const e = {
    id, value: '', innerHTML: '', textContent: '', hidden: false, open: false, children: [],
    classList: { add: (c) => classes.add(c), remove: (c) => classes.delete(c), contains: (c) => classes.has(c), toggle() {} },
    setAttribute: (k, v) => { attrs[k] = String(v); },
    getAttribute: (k) => (k in attrs ? attrs[k] : null),
    removeAttribute: (k) => { delete attrs[k]; },
    addEventListener: (ev, fn) => { (handlers[ev] ||= []).push(fn); },
    fire: (ev) => (handlers[ev] || []).forEach((fn) => fn({ target: e, preventDefault() {} })),
    closest: () => null, querySelector: () => null,
    insertBefore: (node) => { e.children.push(node); if (node.id) doc.byId[node.id] = node; },
    appendChild: (node) => { e.children.push(node); if (node.id) doc.byId[node.id] = node; },
    focus() { doc.focused = e; }, scrollIntoView() { doc.scrolled = e; },
    attrs, classes,
  };
  return e;
}

function setupDom() {
  const doc = { byId: {}, focused: null, scrolled: null };
  const box = fakeEl('box', doc);
  const wrap = fakeEl('wrap', doc);
  box.querySelector = () => wrap;
  for (const n of ['year', 'month', 'day', 'hour', 'minute', 'city-search', 'city-list', 'unknown-time', 'uncertainty', 'manual-tz']) {
    const e = fakeEl(`hd-${n}`, doc);
    e.closest = (sel) => (sel === '.hd-field' ? box : null);
    doc.byId[e.id] = e;
  }
  globalThis.document = {
    getElementById: (id) => doc.byId[id] || null,
    querySelectorAll: () => [],
    addEventListener() {},
    createElement: () => fakeEl('', doc),
  };
  globalThis.window = {};
  return { doc, box };
}

test('hd-form：錯誤顯示在欄位旁（aria-invalid＋aria-describedby），修正後立即收起並通知頁面', async () => {
  const { doc, box } = setupDom();
  const { createBirthForm } = await import('../../assets/js/human-design/hd-form.js');
  const seen = [];
  const form = createBirthForm({ prefix: 'hd', onErrorsChange: (fields) => seen.push(fields.join(',')) });
  form.init();
  const city = doc.byId['hd-city-search'];

  form.showFieldError('birthplace', '請輸入出生城市', 'required');
  const node = doc.byId['hd-birthplace-error'];
  assert.ok(node, '應建立錯誤訊息節點');
  assert.equal(node.textContent, '請輸入出生城市');
  assert.equal(node.hidden, false);
  assert.equal(city.getAttribute('aria-invalid'), 'true');
  assert.equal(city.getAttribute('aria-describedby'), 'hd-birthplace-error');
  assert.ok(box.classes.has('has-error'));
  assert.deepEqual(form.errorFields, ['birthplace']);

  form.focusField('birthplace');
  assert.equal(doc.focused, city);

  // 開始打字（原本是空白錯誤）→ 立即收起
  city.value = '台';
  city.fire('input');
  assert.equal(node.hidden, true);
  assert.equal(city.getAttribute('aria-invalid'), null);
  assert.equal(city.getAttribute('aria-describedby'), null);
  assert.deepEqual(form.errorFields, []);
  assert.equal(seen.at(-1), '');

  // 對不到的錯誤：打字但仍對不到時保留，打到能對上就收起
  form.showFieldError('birthplace', '清單裡找不到', 'unmatched');
  city.value = '亞特';
  city.fire('input');
  assert.equal(node.hidden, false);
  city.value = '高雄';
  city.fire('input');
  assert.equal(node.hidden, true);

  // 送出時才自動帶入；有手動時區時以手動為準（打的字不會蓋掉）
  doc.byId['hd-manual-tz'].value = '-300';
  assert.deepEqual(form.resolveTz(), { offsetMinutes: -300 });
  doc.byId['hd-manual-tz'].value = '';

  // 清單開著時用鍵盤 Tab 離開：下一拍關清單，不蓋住下面的按鈕
  const list = doc.byId['hd-city-list'];
  city.value = '台';
  city.fire('input');
  assert.ok(list.classes.has('is-open'));
  city.fire('focusout');
  await new Promise((r) => setTimeout(r, 0));
  assert.ok(!list.classes.has('is-open'));

  // 手動選時區也算修好地點
  form.showFieldError('birthplace', 'x', 'required');
  doc.byId['hd-manual-tz'].value = '480';
  doc.byId['hd-manual-tz'].fire('change');
  assert.deepEqual(form.errorFields, []);
});

test('結果頁報告區：免費／報告對照、上方預覽按鈕、下一步說明；不新增任何價格', () => {
  const page = read('human-design/index.html');
  const offer = page.slice(page.indexOf('<aside class="hd-result-offer"'), page.indexOf('</aside>', page.indexOf('<aside class="hd-result-offer"')));
  assert.match(offer, /免費排盤已經給你/);
  assert.match(offer, /深度報告多了這些/);
  assert.match(offer, /<button type="button" class="hd-offer-preview-btn" id="hd-report-preview-open" aria-controls="hd-report-preview" aria-expanded="false">/);
  assert.match(offer, /<ol class="hd-offer-steps"/);
  assert.equal((offer.match(/NT\$/g) || []).length, 1, '報告區只能有原本那一個價格');
  assert.match(page, /\.hd-offer-preview-btn \{[^}]*min-height: 46px;/);
  assert.match(page, /id="hd-error" role="alert"/);
  assert.match(read('human-design/relationship/index.html'), /id="hdc-error" role="alert"/);
});

const entryOf = (seen, boxH, viewH) => ({
  isIntersecting: seen > 0, intersectionRect: { height: seen }, boundingClientRect: { height: boxH }, rootBounds: { height: viewH },
});

test('isOfferSeen：一般高度看比例、比視窗高看視窗高度；沒進畫面不算', () => {
  // 區塊 600、視窗 844：門檻＝min(210, 337.6)＝210
  assert.equal(isOfferSeen(entryOf(200, 600, 844)), false);
  assert.equal(isOfferSeen(entryOf(210, 600, 844)), true);
  // 區塊 3000（示意展開，遠高於視窗）：比例 35%＝1050 不可能達到，改看視窗 40%＝337.6
  assert.equal(isOfferSeen(entryOf(330, 3000, 844)), false);
  assert.equal(isOfferSeen(entryOf(844, 3000, 844)), true);
  // 沒進畫面、或排盤前隱藏（高度 0）
  assert.equal(isOfferSeen(entryOf(0, 600, 844)), false);
  assert.equal(isOfferSeen(entryOf(0, 0, 844)), false);
  assert.equal(isOfferSeen({ isIntersecting: false, intersectionRect: { height: 300 }, boundingClientRect: { height: 600 }, rootBounds: { height: 844 } }), false);
  // rootBounds 取不到時用傳入的視窗高度
  assert.equal(isOfferSeen({ ...entryOf(400, 3000, 0), rootBounds: null }, 844), true);
});

test('觀察門檻夠細：任何區塊高度下，可見量一越過條件，下一個門檻都還到得了（不會卡在兩門檻之間漏送）', () => {
  assert.equal(OFFER_THRESHOLDS.length, 21);
  assert.equal(OFFER_THRESHOLDS[1], 0.05);
  for (const viewH of [390, 667, 844, 1080]) {
    for (let boxH = 100; boxH <= 6000; boxH += 50) {
      const required = Math.min(boxH * 0.35, viewH * 0.4);
      const maxRatio = Math.min(1, viewH / boxH); // 一個視窗最多看得到的比例
      const next = OFFER_THRESHOLDS.find((t) => t * boxH >= required);
      assert.ok(next !== undefined && next <= maxRatio + 1e-9, `box ${boxH} / view ${viewH}`);
      assert.equal(isOfferSeen(entryOf(next * boxH, boxH, viewH)), true, `box ${boxH} / view ${viewH}`);
    }
  }
});

test('報告區事件接線：每次排盤重設、預覽記錄入口、按鈕同步展開狀態', () => {
  const ui = read('assets/js/human-design/hd-ui.js');
  assert.match(ui, /state\.lastChart = chart;\s*resetReportOfferTracking\(\);/);
  assert.match(ui, /threshold: OFFER_THRESHOLDS/);
  assert.match(ui, /hd_report_preview_opened', \{ type: state\.lastChart\.type, position: 'result', entry \}/);
  assert.match(ui, /setAttribute\('aria-expanded'/);
});
