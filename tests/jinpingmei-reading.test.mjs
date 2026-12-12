import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const read=path=>readFileSync(path,'utf8');
const readings=JSON.parse(read('_data/jinpingmei_readings.json'));
const cast=new Set(readdirSync('_jinpingmei_characters').filter(f=>f.endsWith('.html'))
  .map(f=>read('_jinpingmei_characters/'+f).match(/^name: "(.+)"$/m)?.[1]));
const books={};
const pad=(n,size=3)=>String(n).padStart(size,'0');
function panel(id) {
  const n=Number(id.slice(4,7));
  if(!books[n]){
    const window={};
    runInNewContext(read('assets/jinpingmei-comic/ch'+n+'/book.js'),{window});
    books[n]=window.comicChapters[n].pages.flatMap(page=>page.panels);
  }
  const frame=books[n].find(p=>p.id===id);
  assert.equal(frame?.sources.review,'checked',id);
  return frame;
}
test('共讀篇目固定連結、人物和漫畫插圖均可查回正本',()=>{
  const ids=readings.map(r=>r.id);
  assert.equal(new Set(ids).size,ids.length);
  for(const r of readings){
    assert.match(r.id,/^[a-z-]+$/);
    assert.ok(r.task && r.steps.length && r.people.length);
    for(const name of r.people) assert.ok(cast.has(name),name);
    if(r.art){
      assert.ok(r.steps.some(s=>s.frame===r.art.id));
      const original=panel(r.art.id);
      for(const [key,value] of Object.entries(r.art)) assert.equal(value,original[key]);
    }
  }
});
for(const r of readings) test('共讀逐字核對與畫格反查 · '+r.title,()=>{
  for(const s of r.steps){
    for(const edition of ['wanli','chongzhen']){
      const {chapter,p,quote,mark}=s[edition];
      const anchor='p-'+pad(chapter)+'-'+pad(p,4);
      const html=read('_jinpingmei/'+(edition==='wanli'?'':'chongzhen-')+pad(chapter)+'.html');
      const text=html.split('<p id="'+anchor+'">')[1]?.split('</p>')[0];
      assert.ok(mark && quote.includes(mark) && text?.includes(quote),edition+anchor+quote);
      assert.doesNotMatch(quote,/[<>]/);
      if(s.frame) assert.ok(panel(s.frame).sources[edition].includes(anchor),s.frame+anchor);
    }
  }
});
