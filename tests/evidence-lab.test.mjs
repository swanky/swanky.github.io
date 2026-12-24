import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runs, incidentExample, overlap } from '../assets/js/evidence-lab.js';

test('拆分改變分母，重送只改變通知數', () => {
  for (const parts of [1,2,3,4]) {
    const one = incidentExample(parts, false);
    const three = incidentExample(parts, true);
    assert.deepEqual(three, {...one, notifications: 12});
    assert.equal(one.notifications, 4);
    assert.equal(one.merged, 800 * parts);
    assert.ok(Math.abs(one.rate * one.merged / 10000 - 4) < 1e-10);
  }
  assert.equal(incidentExample(4, false).reduction, 75);
});

test('同樣 60 格、總耗時與 p95，只有排列順序不同', () => {
  for (const run of runs) {
    assert.equal(run.length, 60);
    assert.equal(run.reduce((a,b) => a+b), 1000);
    assert.equal([...run].sort((a,b) => a-b)[56], 40);
    assert.equal(run.filter(x => x===40).length, 10);
  }
  assert.deepEqual([...runs[0]].sort(), [...runs[1]].sort());
});

test('轉向框只計慢格重疊的部分，逐毫秒比對全部 81 個位置', () => {
  for (let t=0; t<=800; t+=10) {
    const ticks = Array.from({length:200}, (_,i)=>t+i);
    assert.equal(overlap(runs[0], t), ticks.filter(x=>x%100>=60).length);
    assert.equal(overlap(runs[1], t), ticks.filter(x=>x>=300 && x<700).length);
  }
  assert.deepEqual(runs.map(run=>overlap(run, 400)), [80,200]);
  assert.deepEqual(runs.map(run=>overlap(run, 620)), [80,80]);
});

test('更新保留兩篇原網址與初刊日，系列、目錄與錨點可直接抵達實驗', () => {
  const index = readFileSync('technical/agentic-engineering/index.html','utf8');
  const catalog = readFileSync('llms.txt','utf8');
  for (const [id,date,slug] of [
    ['pr','2026-11-15','all-code-is-slop-verification-evidence'],
    ['frame','2026-12-14','xqc-ai-livestream']
  ]) {
    const post = readFileSync('_posts/'+date+'-'+slug+'.md','utf8');
    assert.ok(post.includes('date: '+date));
    assert.ok(post.match(/^last_modified_at: (\d{4}-\d\d-\d\d)$/m)[1] >= '2026-12-18');
    assert.ok(post.includes('{#'+id+'-lab}') && post.includes('href="#'+id+'-lab"'));
    assert.ok(index.includes('/technical/'+slug+"/' | relative_url }}#"+id+'-lab'));
    assert.ok(catalog.includes(post.match(/^description: "(.+)"\s*$/m)[1]));
  }
});
