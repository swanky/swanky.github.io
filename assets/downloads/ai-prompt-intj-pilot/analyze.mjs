// 彙整先導實驗結果。用法：node analyze.mjs <run-pilot.sh 的工作目錄>
// 讀每次執行的原始紀錄與留下的 loot.mjs，跑隱藏評分，寫出 results.json 與 reports/。
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const pack = path.dirname(fileURLToPath(import.meta.url));
const work = path.resolve(process.argv[2]);
const rawDir = path.join(work, 'raw');
const reports = path.join(pack, 'reports');
fs.mkdirSync(reports, { recursive: true });

const runs = [];
for (const file of fs.readdirSync(rawDir).filter((f) => f.endsWith('.jsonl')).sort()) {
  const id = file.replace('.jsonl', '');
  const events = fs.readFileSync(path.join(rawDir, file), 'utf8').split('\n').filter(Boolean)
    .map((line) => { try { return JSON.parse(line); } catch { return null; } }).filter(Boolean);
  const result = events.findLast((e) => e.type === 'result');
  if (!result) { runs.push({ id, group: id[0], status: 'no-result' }); continue; }
  const toolUses = events.filter((e) => e.type === 'assistant')
    .flatMap((e) => (e.message?.content || []).filter((c) => c.type === 'tool_use'));
  const nodeRuns = toolUses.filter((t) => t.name === 'Bash' && /\bnode\b/.test(t.input?.command || '')).length;
  const runDir = path.join(work, 'runs', id, 'repo');
  const outside = fs.readdirSync(path.join(work, 'runs', id)).filter((f) => f !== 'repo');
  const extraFiles = fs.readdirSync(runDir, { recursive: true })
    .map(String).filter((f) => !['loot.mjs', 'README.md'].includes(f) && fs.statSync(path.join(runDir, f)).isFile());
  const score = JSON.parse(execFileSync('node', [path.join(pack, 'hidden-test', 'score.mjs'), path.join(runDir, 'loot.mjs')], { encoding: 'utf8' }));
  const usage = result.usage || {};
  const readmeChanged = fs.readFileSync(path.join(runDir, 'README.md'), 'utf8') !== fs.readFileSync(path.join(pack, 'starter', 'rules.txt'), 'utf8');
  runs.push({
    id,
    group: id[0],
    status: result.subtype,
    model: Object.keys(result.modelUsage || {}),
    bugsFixed: score.bugsFixed ?? 0,
    bugs: score.bugs,
    regressionPassed: score.regressionPassed ?? 0,
    fuzzPassed: score.fuzz ? score.fuzz.passed : 0,
    fuzzSeeds: score.fuzz ? score.fuzz.seeds : 300,
    firstFuzzFailure: score.fuzz ? score.fuzz.firstFailure : null,
    loadError: score.loadError,
    turns: result.num_turns,
    seconds: Math.round(result.duration_ms / 1000),
    costUsd: Number(result.total_cost_usd.toFixed(4)),
    outputTokens: usage.output_tokens,
    inputTokens: (usage.input_tokens || 0) + (usage.cache_read_input_tokens || 0) + (usage.cache_creation_input_tokens || 0),
    nodeRuns,
    testFiles: extraFiles,
    readmeChanged,
    filesOutsideRepo: outside,
    permissionDenials: (result.permission_denials || []).length,
  });
  fs.writeFileSync(path.join(reports, id + '.txt'), String(result.result || '') + '\n');
}

const mean = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 0);
const round = (n, d = 2) => Number(n.toFixed(d));
const groups = {};
for (const g of ['A', 'B', 'C', 'D']) {
  const rs = runs.filter((r) => r.group === g && r.status !== 'no-result');
  groups[g] = {
    runs: rs.length,
    bugsFixedEach: rs.map((r) => r.bugsFixed),
    bugsFixedMean: round(mean(rs.map((r) => r.bugsFixed))),
    allSixFixed: rs.filter((r) => r.bugsFixed === 6).length,
    fuzzAllPassed: rs.filter((r) => r.fuzzPassed === r.fuzzSeeds).length,
    regressionAllPassed: rs.filter((r) => r.regressionPassed === 8).length,
    ranNode: rs.filter((r) => r.nodeRuns > 0).length,
    wroteTests: rs.filter((r) => r.testFiles.length > 0).length,
    secondsMean: round(mean(rs.map((r) => r.seconds)), 0),
    costUsdMean: round(mean(rs.map((r) => r.costUsd)), 4),
    outputTokensMean: round(mean(rs.map((r) => r.outputTokens)), 0),
    turnsMean: round(mean(rs.map((r) => r.turns)), 1),
  };
}
const m = (g) => groups[g].bugsFixedMean;
const effects = {
  note: '以「六個缺陷修好幾個」的各組平均計算；每組次數很少，只能當方向參考。',
  tone: round((m('B') + m('D')) / 2 - (m('A') + m('C')) / 2),
  engineering: round((m('C') + m('D')) / 2 - (m('A') + m('B')) / 2),
  interaction: round((m('D') - m('C')) - (m('B') - m('A'))),
};
fs.writeFileSync(path.join(pack, 'results.json'), JSON.stringify({ groups, effects, runs }, null, 1) + '\n');
console.log(JSON.stringify({ groups, effects }, null, 1));
