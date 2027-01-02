// compare-pro.test.mjs — 跨體系問題分析、四大結構面向、四套多規則差異比對、顧問模式與責任邊界驗證。
import '../_setup-astronomy.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { _injectIztro } from '../../assets/js/ziwei/ziwei-engine.js';
import {
  computeAll, compareDimensions, analyzeQuestion, compareAllRuleVariants,
  detectQuestionCategory, detectResponsibilityBoundary, compareBriefData,
  QUESTION_DOMAINS, DIMENSIONS,
} from '../../assets/js/compare/compare-core.js';
import {
  CONSULTANT_STEPS, CHECKLIST_ITEMS,
  loadCompareCases, saveCompareCase, deleteCompareCase, clearCompareCases,
  exportCompareCasesText, importCompareCasesText, buildCompareReportText,
} from '../../assets/js/compare/compare-consultant.js';
import { buildAiBrief } from '../../assets/js/core/core-ai-brief.js';

globalThis.self = globalThis.self || globalThis;
_injectIztro(createRequire(import.meta.url)('../../assets/vendor/iztro/iztro.min.js'));

const TPE = { zh: '台北市', tz: 'Asia/Taipei', lat: 25.03, lon: 121.57 };
const SAMPLE = { y: 1990, mo: 6, d: 15, h: 14, mi: 30, gender: 'female', city: TPE, name: '小華', refDate: '2027-01-02' };

test('四大跨體系結構面向全部可計算、具排盤依據且無 undefined/NaN', () => {
  assert.equal(DIMENSIONS.length, 4);
  const r = computeAll(SAMPLE);
  const dims = compareDimensions(r);
  assert.deepEqual(dims.map((d) => d.id), ['initiative', 'rhythm', 'collaboration', 'decision']);
  for (const d of dims) {
    assert.equal(d.rows.length, 4);
    assert.ok(['agree', 'lean', 'split', 'weak'].includes(d.verdict.kind));
    for (const row of d.rows) {
      assert.ok(row.value && row.basis && !/undefined|NaN/.test(row.value + row.basis));
    }
  }
});

test('六大人生問題主題自動偵測、四套分論、共識矛盾、綜合觀察與責任邊界', () => {
  const r = computeAll(SAMPLE);
  assert.equal(detectQuestionCategory('收到跨領域高薪挖角但常出差，該轉職嗎？').id, 'career');
  assert.equal(detectQuestionCategory('想跟朋友合夥創業怎麼分工才不磨耗？').id, 'partnership');
  assert.equal(detectQuestionCategory('這筆儲蓄該怎麼配置風險或買房？').id, 'money');
  assert.equal(detectQuestionCategory('和伴侶感情步調不一致該怎麼溝通？').id, 'relationship');
  assert.equal(detectQuestionCategory('最近長期疲勞失眠很耗損怎麼調作息？').id, 'wellbeing');
  assert.equal(detectQuestionCategory('接下來三年哪一年是重要時機轉折？').id, 'timing');

  for (const dom of QUESTION_DOMAINS) {
    const qa = analyzeQuestion(r, { question: dom.sample, category: dom.id });
    assert.equal(qa.category, dom.id);
    assert.equal(qa.readings.length, 4);
    for (const rd of qa.readings) {
      assert.ok(rd.indicator && rd.interpretation && rd.basis);
      assert.ok(!/undefined|NaN/.test(rd.indicator + rd.interpretation + rd.basis));
    }
    assert.ok(qa.synthesis.length > 20);
    assert.equal(qa.verificationSteps.length, 3);
    assert.ok(qa.boundaryNotice.standard.includes('客觀天文與曆法數據'));
  }

  // 高風險責任邊界自動警示
  const med = detectResponsibilityBoundary('我最近失眠焦慮是不是憂鬱症，該不該停藥？');
  assert.ok(med.alerts.some((a) => a.id === 'medical'));
  const leg = detectResponsibilityBoundary('跟合夥人有合約糾紛要不要提告打官司？');
  assert.ok(leg.alerts.some((a) => a.id === 'legal'));
  const fin = detectResponsibilityBoundary('要不要借錢開槓桿投資買股票？');
  assert.ok(fin.alerts.some((a) => a.id === 'financial'));
});

test('多規則差異比對：晚子時、1975 台灣夏令時、真太陽時跨時辰邊界皆能真實反映差異', () => {
  // 1. 晚子時 23:30：23:00 換日 vs 晚子時歸當日，必改變八字日柱與紫微命宮
  const lateDiff = compareAllRuleVariants({ y: 1995, mo: 10, d: 3, h: 23, mi: 30, gender: 'female', city: TPE, refDate: '2027-01-02' });
  assert.equal(lateDiff.anyChanged, true);
  assert.equal(lateDiff.rows.find((x) => x.key === 'bazi-day').changed, true);
  assert.equal(lateDiff.rows.find((x) => x.key === 'ziwei-soul').changed, true);

  // 2. 1975-07-15 13:20 台北（夏令時）：回撥標準時變 12:20（午時），改變八字時柱與紫微命宮
  const dstDiff = compareAllRuleVariants({ y: 1975, mo: 7, d: 15, h: 13, mi: 20, gender: 'female', city: TPE, refDate: '2027-01-02' });
  assert.equal(dstDiff.anyChanged, true);
  assert.equal(dstDiff.rows.find((x) => x.key === 'bazi-hour').changed, true);
  assert.equal(dstDiff.rows.find((x) => x.key === 'ziwei-soul').changed, true);

  // 3. 2027-01-02 12:59 台北：鐘錶午時，啟用真太陽時 (+2分 → 13:01) 跨入未時，改變時柱與紫微命宮
  const tstDiff = compareAllRuleVariants({ y: 2027, mo: 1, d: 2, h: 12, mi: 59, gender: 'female', city: TPE, refDate: '2027-01-02' });
  assert.equal(tstDiff.anyChanged, true);
  const hourRow = tstDiff.rows.find((x) => x.key === 'bazi-hour');
  assert.equal(hourRow.changed, true);
  assert.notEqual(hourRow.values[0], hourRow.values[1]);
});

test('顧問模式：五步教學、10 項檢核、本機個案 CRUD 備份往返與結構化報告匯出', () => {
  assert.equal(CONSULTANT_STEPS.length, 5);
  assert.equal(CHECKLIST_ITEMS.length, 10);

  const mem = new Map();
  const mockStore = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, String(v)) };
  assert.deepEqual(loadCompareCases(mockStore), []);
  const saved = saveCompareCase({
    label: '職涯轉折個案', y: 1990, mo: 6, d: 15, h: 14, mi: 30, gender: 'female',
    cityZh: '台北市', question: '該不該轉職？', notes: '當事人對人際共識很有共鳴', checklist: ['c1', 'c2', 'c10'], tags: ['轉職'],
  }, mockStore);
  assert.equal(saved.ok, true);
  assert.equal(loadCompareCases(mockStore).length, 1);

  const backup = exportCompareCasesText(mockStore);
  clearCompareCases(mockStore);
  assert.equal(loadCompareCases(mockStore).length, 0);
  const imp = importCompareCasesText(backup, mockStore);
  assert.equal(imp.ok, true);
  assert.equal(imp.count, 1);
  assert.equal(loadCompareCases(mockStore)[0].notes, '當事人對人際共識很有共鳴');
  deleteCompareCase(saved.item.id, mockStore);
  assert.equal(loadCompareCases(mockStore).length, 0);

  // 報告匯出與隱私隱藏模式
  const r = computeAll(SAMPLE);
  const qa = analyzeQuestion(r, { question: '該不該合夥投資創業？' });
  const rd = compareAllRuleVariants(SAMPLE);
  const report = buildCompareReportText(r, { analysis: qa, dimensions: compareDimensions(r), ruleDiff: rd, notes: '觀察紀錄 A', checklist: ['c1', 'c10'], today: '2027-01-02' });
  for (const kw of ['【一、計算事實與時間邊界', '【二、不同排盤規則結果差異比對】', '【三、針對人生問題的四套系統分別解讀】', '【四、跨體系共識、矛盾與綜合觀察', '觀察紀錄 A', '【七、工具定位與責任邊界】', '投資與財務邊界']) {
    assert.ok(report.includes(kw), `顧問報告缺少：${kw}`);
  }
  const hidden = buildCompareReportText(r, { analysis: qa, hidePersonal: true, today: '2027-01-02' });
  assert.ok(!hidden.includes('小華') && !hidden.includes('1990-06-15'));
});

test('AI 提問三深度（事實與詮釋分層＋責任邊界）與頁面可見文案無工程黑話與禁詞', () => {
  const r = computeAll({ ...SAMPLE, y: 1995, mo: 10, d: 3, h: 23, mi: 30 });
  const rd = compareAllRuleVariants(r.birth);
  for (const depth of ['standard', 'pro', 'consultant']) {
    const bd = compareBriefData(r, {
      today: '2027-01-02', depth, question: '明年適合換跑道嗎？', ruleDiff: rd,
      consultantNotes: '偏好先小步驗證', checklistDone: ['c1', 'c2'],
    });
    const text = buildAiBrief(bd, { say: '明年適合換跑道嗎？', today: '2027-01-02', age: 31 });
    assert.ok(text.includes('計算事實') && text.includes('責任邊界'));
    if (depth === 'pro') assert.ok(text.includes('不同時間規則造成的盤面差異'));
    if (depth === 'consultant') assert.ok(text.includes('顧問筆記與會談脈絡') && text.includes('偏好先小步驗證'));
    for (const bad of ['神準', '命中註定', '大凶', '注定', '一定會', 'prompt', 'JSON', 'Markdown', 'localStorage']) {
      assert.ok(!text.includes(bad), `${depth} AI 提問不可含禁詞：${bad}`);
    }
  }

  for (const rel of ['explore/compare/index.html', 'explore/index.html', 'bazi/index.html']) {
    const html = readFileSync(fileURLToPath(new URL(`../../${rel}`, import.meta.url)), 'utf8');
    const body = html.slice(html.indexOf('<main')).replace(/<script[\s\S]*?<\/script>/g, '');
    for (const bad of ['localStorage', 'JSON', 'Markdown', '純前端', 'prompt', '神準', '命中註定', '大凶', '台灣大哥大', '部經理']) {
      assert.ok(!body.includes(bad), `${rel} 可見區不可含：${bad}`);
    }
  }
});
