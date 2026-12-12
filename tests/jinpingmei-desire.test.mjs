import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const {chapters,counts,stats,total}=JSON.parse(read('_data/jpm_desire.json'));
test('情慾細讀的場數、雙版獨立段號與同段漫畫均可回查',()=>{
  const seen={},sources={w:new Set(),c:new Set()},panels=new Map();
  assert.equal(chapters.length,100);
  for(let n=1;n<=100;n++){
    for(const e of ['c','w']){
      const file=(e==='c'?'chongzhen-':'')+String(n).padStart(3,'0');
      const html=read('_jinpingmei/'+file+'.html');
      for(const [,id] of html.matchAll(/<p id="(p-\d+-\d+)">/g))sources[e].add(id);
    }
    const window={};
    runInNewContext(read('assets/jinpingmei-comic/ch'+n+'/book.js'),{window});
    for(const page of window.comicChapters[n].pages)for(const f of page.panels)panels.set(f.id,f);
  }
  chapters.forEach(({n,scenes,count,note},index)=>{
    assert.equal(n,index+1);
    assert.ok(note.length>=50&&scenes.length>0);
    assert.equal(count,scenes.filter(e=>'親試迫'.includes(e.type)).length);
    assert.equal(new Set(scenes.map(e=>e.title)).size,scenes.length);
    for(const e of scenes){
      seen[e.type]=(seen[e.type]||0)+1;
      assert.ok(e.w.length+e.c.length>0);
      for(const k of ['w','c'])for(const id of e[k])assert.ok(sources[k].has(id),n+' '+e.title+' '+id);
      if(e.frame){
        const f=panels.get(e.frame);
        assert.equal(Number(e.frame.split('-')[1]),n);
        assert.ok(e.w.some(id=>f.sources.wanli.includes(id))||e.c.some(id=>f.sources.chongzhen.includes(id)),e.title);
      }
    }
  });
  assert.deepEqual(seen,stats);
  assert.deepEqual(counts.map(c=>c.value),counts.map(c=>seen[c.type]));
  assert.equal(total,counts.reduce((s,c)=>s+c.value,0));
  assert.equal(total,chapters.reduce((s,c)=>s+c.count,0));
  assert.ok(chapters[3].scenes.some(e=>e.type==='續'&&e.w.includes('p-004-0007')&&e.c.includes('p-004-0006')));
  assert.equal(chapters[26].scenes.filter(e=>e.type==='迫').length,2);
  assert.ok(chapters[53].scenes.some(e=>e.c.includes('p-054-0018')&&!e.w.length));
});