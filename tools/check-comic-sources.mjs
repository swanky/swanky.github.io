// Run with --write only after reviewing text changes and their affected frames.
import {SOFT_BREAK} from './lib/soft-breaks.mjs';
import {readFileSync, writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';

const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
export function audit(write=false) {
  const ids=new Set(), texts=new Map(), routes={}, fingerprints={};
  const catalog=JSON.parse(read('_data/jinpingmei_comic.json')).chapters;
  let checked=0, unmatched=0, edges=0;
  for(const {number:n,panels,pages} of catalog) {
    const window={};
    runInNewContext(read('assets/jinpingmei-comic/ch'+n+'/book.js'),{window});
    const book=window.comicChapters[n];
    assert.equal(book.pages.length,pages);
    const frames=book.pages.flatMap(page=>page.panels);
    assert.equal(frames.length,panels);
    for(const {id,sources,text,alt} of frames) {
      // Check decoded strings. The caption renderer splits narration and speech on real newlines.
      for(const [field,value] of Object.entries({text,alt}))
        assert.doesNotMatch(value||'',/\\[nr]/u,id+' '+field+' 含多餘的換行跳脫字元');
      const linked=[];
      assert.match(id,/^jpm-\d{3}-\d{4}$/);
      assert.ok(!ids.has(id),id);
      ids.add(id);
      assert.ok(['checked','candidate'].includes(sources.review),id);
      if(sources.review==='checked') checked++;
      if(sources.relation){
        assert.ok(['context','abridged'].includes(sources.relation),id);
        assert.ok(sources.note?.trim(),id+' 缺少版本說明');
      }
      for(const key of Object.keys({...sources.quotes,...sources.lead}))
        assert.ok(['wanli','chongzhen'].includes(key),id);
      assert.ok(sources.chongzhen.length||sources.review==='candidate',id);
      if(!sources.chongzhen.length) unmatched++;
      assert.ok(sources.wanli.length,id);
      for(const edition of ['wanli','chongzhen']) {
        const refs=sources[edition];
        assert.ok(Array.isArray(refs)&&new Set(refs).size===refs.length,id);
        const quote=sources.quotes?.[edition];
        const passages=refs.map(anchor=>{
          assert.match(anchor,/^p-\d{3}-\d{4}$/);
          const serial=anchor.slice(2,5);
          const key=edition+'-'+serial;
          if(!texts.has(key)) {
            const html=read('_jinpingmei/'+(edition==='wanli'?'':'chongzhen-')+serial+'.html');
            assert.ok(html.includes('edition: "'+edition+'"'),key);
            const paras=new Map();
            for(const [,p,t] of html.matchAll(/<p id="(p-\d+-\d+)">([\s\S]*?)<\/p>/g)) {
              assert.ok(!paras.has(p),key+p);
              // 長段落的換行標記只影響畫面，核對引文和指紋時拿掉
              paras.set(p,t.split(SOFT_BREAK).join('').trim());
            }
            fingerprints[key]=createHash('sha256').update(JSON.stringify([...paras])).digest('hex');
            texts.set(key,paras);
          }
          const t=texts.get(key).get(anchor);
          assert.ok(t,[id,edition,anchor].join(' '));
          const route=routes[key]??=[];
          if(!route.includes(n)) route.push(n);
          edges++;
          return t;
        });
        linked.push(...passages);
        const lead=sources.lead?.[edition];
        if(lead!==undefined)assert.ok(typeof lead==='string'&&lead.trim()&&quote&&passages.some(t=>
          t.includes(lead)&&t.indexOf(lead)+lead.length<=t.indexOf(quote)),id+' '+edition+' 前引需與標句同段且在前');
        if(quote)assert.ok(passages.some(t=>t.includes(quote)),id+' '+quote);
      }
      // A short line can span punctuation but must occur in a single linked paragraph.
      for(const [,line] of text.matchAll(/「([^「」]+)」/gu))
        assert.ok(linked.some(t=>t.replaceAll('囬','回').includes(line)),id+' 引文未見於本格兩版段落「'+line+'」');
    }
  }
  for(const [path,data] of [['_data/jinpingmei_comic_routes.json',routes],['tests/jinpingmei-comic-texts.json',fingerprints]]) {
    if(write)writeFileSync(new URL('../'+path,import.meta.url),JSON.stringify(data,null,2)+'\n');
    else assert.deepEqual(JSON.parse(read(path)),data,'原文或跨回對照有變動，請核對 '+path);
  }
  return {chapters:catalog.length,frames:ids.size,checked,unmatched,edges};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)
  console.log(audit(process.argv.includes('--write')));
