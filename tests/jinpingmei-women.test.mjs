import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const file = path => new URL('../'+path,import.meta.url);
const read = path => readFileSync(file(path),'utf8');
const women = JSON.parse(read('_data/jpm_women.json'));
const dir = 'assets/img/jinpingmei/desire/';
const article = 'jinpingmei/reading/desire/';
const pad = (n,size=3) => String(n).padStart(size,'0');

test('八位女性的十九幕各有圖，兩版原段都能定位，摘句逐字見於詞話本',()=>{
  assert.equal(women.length,8);
  assert.equal(new Set(women.map(w=>w.slug)).size,women.length);
  let stories=0, panels=0, quotes=0;
  for(const woman of women){
    assert.ok(existsSync(file(dir+woman.slug+'.webp')),woman.slug);
    assert.ok([2,3].includes(woman.scenes.length));
    assert.equal(new Set(woman.scenes.map(s=>s.n)).size,woman.scenes.length);
    for(const scene of woman.scenes){
      stories++;
      const nn=pad(scene.n);
      const ids={};
      for(const [edition,refs,prefix] of [['wanli',scene.w,''],['chongzhen',scene.c,'chongzhen-']]){
        assert.ok(refs.length);
        const html=read('_jinpingmei/'+prefix+nn+'.html');
        ids[edition]=refs.map(n=>'p-'+nn+'-'+pad(n,4));
        const text=ids[edition].map(id=>{
          const match=html.match(new RegExp('<p id="'+id+'">(.*?)</p>'));
          assert.ok(match,id);
          return match[1];
        });
        if(edition==='wanli'&&scene.quote){
          assert.ok(text.some(s=>s.includes(scene.quote)),scene.quote);
          quotes++;
        }
      }
      if(scene.special==='vine'){
        assert.equal(nn,'027');
        const sequence=read('_includes/jinpingmei/desire/vine.html');
        assert.equal(sequence.match(/<figure\b/g).length,5);
        for(const shot of ['mat','slippers','pillow']){
          const name='vine-'+shot+'.webp';
          assert.ok(sequence.includes(name)&&existsSync(file(dir+name)));
        }
        continue;
      }
      const window={};
      runInNewContext(read('assets/jinpingmei-comic/ch'+scene.n+'/book.js'),{window});
      const frames=window.comicChapters[scene.n].pages.flatMap(page=>page.panels);
      for(const item of scene.panels){
        panels++;
        const panel=frames.find(f=>f.id===item.id);
        assert.ok(panel,item.id);
        assert.equal(item.file,panel.image.replace(/\.(jpe?g|png)$/i,'.webp'));
        assert.equal(item.width,panel.width);
        assert.equal(item.height,panel.height);
        assert.ok(item.alt.trim());
        for(const edition of Object.keys(ids)){
          assert.ok(panel.sources[edition].length);
          for(const id of panel.sources[edition])assert.ok(ids[edition].includes(id),item.id+' '+edition+' '+id);
        }
      }
    }
  }
  assert.deepEqual([stories,panels,quotes],[19,23,16]);
});

test('雙版統計與細讀共用一個入口，舊連結保留查詢和定位',()=>{
  const page=read(article+'index.html'),redirect=read(article+'editions/index.html');
  const archive=read('_includes/jinpingmei/desire/archive.html');
  assert.ok(page.includes('include jinpingmei/desire/archive.html'));
  assert.equal((read('llms.txt').match(/\/jinpingmei\/reading\/desire\//g)||[]).length,1);
  assert.ok(redirect.includes('sitemap: false') && redirect.includes('location.replace('));
  assert.ok(redirect.includes('location.search') && redirect.includes('location.hash'));
  assert.doesNotMatch(archive,/desire\/editions\//);
  for(const id of ['list','reckoning','lookup'])assert.ok(archive.includes('<details id="'+id+'"'));
  assert.ok(archive.includes('id="ch-{{ ch.n }}"'));
  assert.ok(archive.includes('site.data.jpm_editions'));
});
