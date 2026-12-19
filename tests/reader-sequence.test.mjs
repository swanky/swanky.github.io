import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { arrange, readOrder, rotateMiddle } from '../assets/js/reader-sequence.js';

test('八張選片依照《安全起見》精選順序，讀圖提示及小圖完整', () => {
  const photos = JSON.parse(readFileSync('_data/reader_sequence.json'));
  const series = readFileSync('_data/photography_for_your_safety.yml','utf8');
  const images = JSON.parse(readFileSync('_data/photography_image_manifest.json'));
  assert.equal(series.match(/- image:/g).length,43);
  assert.equal(photos.length,8);
  assert.deepEqual(photos.map(p=>p.image),series.split('featured:')[1].trim().split(/\s*- /).filter(Boolean));
  for (const p of photos) {
    assert.ok(p.alt && p.pose && p.scale && p.gaze && p.note);
    assert.ok(existsSync('.'+images[p.image].src_480));
  }
});

test('任選三張可重開、交換、逐一試遍六種中段，重複值和越界值不載入', () => {
  for (const bad of ['0-2-3','2-2-5','3-4-9','3-4','-1-3-5','1-2-3x',null]) {
    assert.deepEqual(readOrder(bad,8),[null,null,null]);
  }
  assert.deepEqual(arrange([2,null,null],1,2),[null,2,null]);
  for(let a=0;a<8;a++) for(let b=0;b<8;b++) for(let c=0;c<8;c++) {
    if(new Set([a,b,c]).size!==3) continue;
    let order=readOrder([a+1,b+1,c+1].join('-'),8);
    assert.deepEqual(arrange(order,2,a),[c,b,a]);
    const tried=new Set();
    for(let i=0;i<6;i++){
      order=rotateMiddle(order,8);
      assert.equal(new Set(order).size,3);
      tried.add(order[1]);
    }
    assert.equal(tried.size,6);
    assert.deepEqual(order,[a,b,c]);
  }
});
