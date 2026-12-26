import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { changes, deltaFixes, rewriteJson, syncFrames, syncQuestions, syncQuote } from '../tools/sync_text_corrections.mjs';

const rows = changes('回目\n\n　𥧥舊甲乙丙\n丁戊。\n', '回目\n\n　𥧥甲乙新丙\n己戊。\n', [
  [2, '舊甲', '甲'], [2, '乙丙', '乙新丙'], [2, '丁戊', '己戊'],
], '例');

test('逐一套用補字、刪字和改字，可跨硬換行，不截斷罕字', () => {
  assert.equal(syncQuote(rows[1], '𥧥舊甲乙丙丁', '例'), '𥧥甲乙新丙己');
  assert.equal(syncQuote(rows[1], '甲乙丙丁戊', '例'), '甲乙新丙己戊');
  assert.equal(syncQuote(rows[1], '甲乙新丙己', '例'), '甲乙新丙己');
  assert.equal(syncQuote(rows[1], '丙丁', '例'), '丙己');
  assert.equal(syncQuote(rows[1], '舊甲乙', '例'), '甲乙');
});

test('無法重現、引文消失、重複或找不到時停止，不猜位置', () => {
  assert.throws(() => changes('甲\n', '乙\n', [], '例'), /無法重現/);
  assert.throws(() => syncQuote(rows[1], '舊', '例'), /人工核對/);
  assert.throws(() => syncQuote(rows[1], '從未出現', '例'), /人工核對/);
  const repeated = changes('甲甲\n', '乙丙\n', [[1, '甲甲', '乙丙']], '例');
  assert.throws(() => syncQuote(repeated[0], '甲', '例'), /人工核對/);
  assert.throws(() => syncQuote(undefined, '甲', '例'), /找不到原段落/);
});

test('同一段號及同一句分見兩版與圖說，只改指定版的 main、mainMore，保留原始排版', () => {
  const source = '{\r\n "line":"乙丙丁","main":["0002","乙丙丁"], "early":["0002","乙丙丁"],\r\n "mainMore":[["0002","丙丁"]], "earlyMore":[["0002","丙丁"]]\r\n}\r\n';
  const edit = data => syncFrames(data, 'main', rows, '例');
  const result = rewriteJson(source, edit);
  assert.equal(result, source.replace('"main":["0002","乙丙丁"]', '"main":["0002","乙新丙己"]')
    .replace('"mainMore":[["0002","丙丁"]]', '"mainMore":[["0002","丙己"]]'));
  assert.equal(rewriteJson(result, edit), result);
});

test('提問依版本的回次差計算，另一版仍要舊引文時不自動更改', () => {
  const books = [{ id: 'shuihu', editions: [{ id: 'first' }, { id: 'second', story_offset: 1 }] }];
  const source = 'shuihu:\r\n  c2:\r\n    hint: 乙丙丁\r\n      - { label: 兩版, quote: 乙丙丁, second: 2 }\r\n';
  const lookup = (b, id, n) => b === 'shuihu' && id === 'second' && n === 3 ? rows : undefined;
  assert.equal(syncQuestions(source, books, lookup), source.replace('quote: 乙丙丁', 'quote: 乙新丙己'));
  assert.throws(() => syncQuestions(source.replace('second:', 'first: 2, second:'), books, lookup), /各版共用/);
});

test('數字鍵保留來源順序，僅動指定的字串，保留相同內容與跳脫符號', () => {
  const source = '{"12":"甲","1":"甲","註":["\\u7532","甲\\\"乙"],"段":3}';
  assert.equal(rewriteJson(source, data => { data[1] = '乙'; }),
    source.replace('"1":"甲"', '"1":"乙"'));
  assert.throws(() => rewriteJson(source, data => { data.段 = 4; }), /字串/);
});

test('補字落在引文外時保留原句，邊界落在不等長改文中則不猜', () => {
  const [row] = changes('甲乙丙丁\n', '甲𥧥丁\n', [[1, '乙丙', '𥧥']], '例');
  assert.equal(syncQuote(row, '乙丙', '例'), '𥧥');
  assert.throws(() => syncQuote(row, '丙丁', '例'), /人工核對/);
  const [extra] = changes('甲乙\n', '甲字乙\n', [[1, '甲乙', '甲字乙']], '例');
  assert.equal(syncQuote(extra, '乙', '例'), '乙');
});

test('原句在別處重新出現，或重複引文有兩種改法，不能誤判為已同步', () => {
  const [moved] = changes('甲乙與丙丁\n', '改乙與甲乙\n', [[1, '甲乙與', '改乙與'], [1, '與丙丁', '與甲乙']], '例');
  assert.throws(() => syncQuote(moved, '甲乙', '例'), /人工核對/);
  const [row] = changes('甲乙來、甲乙去\n', '改乙來、甲乙去\n', [[1, '甲乙來', '改乙來']], '例');
  assert.throws(() => syncQuote(row, '甲乙', '例'), /人工核對/);
  assert.equal(syncQuote(row, '乙', '例'), '乙');
});

test('撤銷過去的一筆誤改，可與新的更正一起驗證，刪到空白的不能反推', () => {
  const keep = [1, '雨', '雪', '錯字'];
  const delta = deltaFixes([[1, '甲', '乙', '錯字'], keep], [keep, [1, '丙', '丁', '錯字']], '例');
  const [row] = changes('乙雪丙\n', '甲雪丁\n', delta, '例');
  assert.equal(syncQuote(row, '乙雪', '例'), '甲雪');
  assert.throws(() => deltaFixes([[1, '字', '']], [], '例'), /無法反推/);
});
