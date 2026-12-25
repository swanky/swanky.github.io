import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {verse} from '../assets/js/jinpingmei-verse.js';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const data=JSON.parse(read('_data/jpm_editions.json'));
const book=JSON.parse(read('_data/jpm_desire.json'));
const nn=n=>String(n).padStart(3,'0');
const id=(n,p)=>'p-'+nn(n)+'-'+String(p).padStart(4,'0');
const ab=r=>r.k==='A'||r.k==='B';
// 崇禎本第 6、17 回的整理稿混進四段詞話本的詩句，2026-12-25 對過刻本後刪掉。段號不重編，所以中間會跳號。
const removed=new Set(['崇-p-006-0021','崇-p-006-0022','崇-p-017-0008','崇-p-017-0009']);

test('雙版逐回的六類紀錄、段落起訖、續接與公開欄位',()=>{
  assert.equal(data.length,1274);
  assert.equal(new Set(data.map(r=>JSON.stringify(r))).size,data.length);
  assert.ok(data.every(r=>['詞','崇'].includes(r.ed) && Number.isInteger(r.n) && r.n>=1 && r.n<=100));
  const counts={};
  for(const ed of ['詞','崇']){
    const rows=data.filter(r=>r.ed===ed);
    const hist=[...'ABCDEU'].map(k=>rows.filter(r=>r.k===k).length);
    assert.deepEqual(hist,ed==='詞'?[71,34,156,301,13,65]:[70,36,153,299,12,64]);
    assert.equal(rows.filter(ab).length,ed==='詞'?105:106);
    assert.equal(rows.filter(r=>ab(r)&&(r.n<53||r.n>57)).length,102);
    assert.equal(rows.filter(r=>r.from).length,5);
    counts[ed]=[];
    for(let n=1;n<=100;n++){
      const chapter=rows.filter(r=>r.n===n);
      counts[ed].push(chapter.filter(ab).length);
      const html=read('_jinpingmei/'+(ed==='詞'?'':'chongzhen-')+nn(n)+'.html');
      const paras=new Map(Array.from(html.matchAll(/<p id="(p-\d+-\d+)">([\s\S]*?)<\/p>/g),m=>[m[1],m[2]]));
      for(const r of chapter){
        assert.ok(Object.keys(r).every(k=>['n','ed','k','p','q','people','sub','hint','from'].includes(k)));
        assert.ok(r.people && /^[ABCDEU]$/.test(r.k));
        assert.ok(Number.isInteger(r.p)&&Number.isInteger(r.q)&&r.q>=r.p);
        let passage='';
        for(let p=r.p;p<=r.q;p++){
          if(removed.has(ed+'-'+id(n,p))){assert.ok(!paras.has(id(n,p)));continue;}
          assert.ok(paras.has(id(n,p)));
          passage+=paras.get(id(n,p));
        }
        assert.doesNotMatch(JSON.stringify(r),/https?:|<|[A-Za-z]:\\|@/);
        assert.doesNotMatch(r.people,ed==='詞'?/陳敬濟/:/陳經濟/);
        for(const [,quote] of (r.hint||'').matchAll(/「(.*?)」/g))assert.ok(passage.includes(quote),quote);
        if(r.from){
          const [prev,p]=r.from;
          const parents=rows.filter(a=>a.n===prev&&a.p===p);
          assert.ok(prev<n&&parents.length);
          if(ab(r))assert.ok(parents.some(a=>!ab(a)));
        }
      }
    }
    assert.equal(counts[ed].filter(Boolean).length,59);
  }
  assert.deepEqual(counts.詞.flatMap((v,i)=>v===counts.崇[i]?[]:[[i+1,v,counts.崇[i]]]),[[53,2,3]]);
  assert.deepEqual(data.filter(r=>r.n===53&&r.ed==='詞'&&r.p===27).map(r=>r.k),['U','B']);
  assert.deepEqual(data.filter(r=>r.n===93&&[42,31].includes(r.p)&&ab(r)).map(r=>r.k).sort(),['A','B']);
});

test('合讀場面按實圖分流，補畫不跨用未定位的版本',()=>{
  const scenes=book.chapters.flatMap(ch=>ch.scenes.filter(e=>'試迫親'.includes(e.type)));
  assert.equal(scenes.length,203);
  assert.equal(scenes.filter(e=>!e.w.length).length,2);
  assert.equal(scenes.filter(e=>!e.c.length).length,4);
  for(const e of scenes){
    assert.ok(['場中一刻','只畫前後','意象'].includes(e.art));
    assert.ok(e.frame||e.plate);
    if(e.plate)for(const [ed,ids] of [['wanli',e.w],['chongzhen',e.c]]){
      if(ids.length)assert.ok(ids.some(p=>verse(ed,p)?.file==='verse/'+e.plate+'.webp'),e.title);
    }
  }
  assert.deepEqual(Object.fromEntries(Object.keys(book.artCounts).map(k=>[k,scenes.filter(e=>e.art===k).length])),book.artCounts);
  assert.equal(scenes.filter(e=>e.plate).length,6);
  assert.equal(verse('wanli','p-054-0018'),null);
  assert.equal(verse('wanli','p-054-0016'),null);
  assert.equal(verse('chongzhen','p-054-0018').file,'verse/silk-54.webp');
  assert.equal(verse('wanli','p-027-0036').file,verse('chongzhen','p-027-0031').file);
});
