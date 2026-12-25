import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {audit} from '../tools/check-comic-sources.mjs';
import {buildPanels,readBackup} from '../assets/js/jinpingmei-comic-shelf.js';

const read = file => readFileSync(new URL('../'+file,import.meta.url),'utf8');
const routes = JSON.parse(read('_data/jinpingmei_comic_routes.json'));
const load = numbers => {
  const window={};
  for(const n of numbers)runInNewContext(read('assets/jinpingmei-comic/ch'+n+'/book.js'),{window});
  return window;
};
test('百回漫畫正文和插圖圖說不夾帶版本考據或製作說明',()=>{
  const numbers=JSON.parse(read('_data/jinpingmei_comic.json')).chapters.map(ch=>ch.number);
  const chapters=load(numbers).comicChapters;
  const editorial=/崇禎本|詞話本|萬曆本|兩版|兩本都|版本|原著|底本|編者按|改編|補畫|這一格|這裡把|(?:^|[。，])書裡|說書人(?:先|又|忽然|特別|順筆|說|把|點破|揭了底|留下一句|從這裡|講到|這才|卻|引出|問)/u;
  for(const n of numbers){
    const {title,pages}=chapters[n];
    assert.doesNotMatch(title,editorial);
    for(const panel of pages.flatMap(p=>p.panels)){
      for(const field of ['text','alt','insetCaption']){
        assert.doesNotMatch(panel[field]??'',editorial,panel.id+' '+field);
        assert.doesNotMatch(panel[field]??'',/囬/u,panel.id+' '+field+' 漫畫統一用「回」，原文引句保留底本字形');
      }
      if(['jpm-001-0060','jpm-001-0005','jpm-027-0038','jpm-054-0057','jpm-054-0001','jpm-054-0058','jpm-075-0001'].includes(panel.id)){
        assert.ok(panel.sources.note?.trim(),panel.id+' 保留版本差異供對照');
      }
      if(['jpm-027-0034','jpm-027-0038'].includes(panel.id))assert.ok(panel.insetCaption?.trim(),panel.id);
    }
  }
  const reader=read('assets/js/jinpingmei-comic.js');
  assert.match(reader,/text\('figcaption','',panel\.insetCaption\)/);
});
test('漫畫白話解釋都有實際用例，較長的稱呼優先',()=>{
  const words=JSON.parse(read('_data/jinpingmei_comic_words.json'));
  const terms=Object.keys(words);
  for(const term of terms){
    assert.match(term,/^\p{Script=Han}+$/u);
    assert.ok(words[term].trim(),term);
  }
  const pattern=new RegExp(terms.sort((a,b)=>b.length-a.length).join('|'),'gu');
  assert.deepEqual('玳安兒在生藥鋪'.match(pattern),['玳安兒','生藥鋪']);
  const chapters=JSON.parse(read('_data/jinpingmei_comic.json')).chapters;
  const books=load(chapters.map(c=>c.number)).comicChapters;
  const seen=new Set();
  for(const book of Object.values(books)){
    for(const page of book.pages)for(const panel of page.panels){
      for(const term of panel.text.match(pattern)??[])seen.add(term);
    }
  }
  assert.deepEqual(seen,new Set(terms));
});
test('逐格核對雙本段號、引文、分段指紋與反查索引',()=>{
  const report=audit();
  assert.ok(report.edges>=report.frames);
  assert.equal(report.checked,report.frames);
  assert.equal(report.unmatched,0);
});
test('同頁的搬家與贈緞分開對照，崇禎本跨回',()=>{
  const [move,tea,reply,neighbors,gift]=load([1]).comicChapters[1].pages[24].panels;
  assert.equal(move.sources.wanli[0],'p-001-0059');
  assert.equal(tea.id,'jpm-001-0049');
  assert.equal(reply.sources.quotes.wanli,'自家骨肉');
  assert.equal(neighbors.sources.wanli[0],'p-001-0062');
  assert.equal(gift.id,'jpm-001-0038');
  assert.equal(gift.sources.wanli[0],'p-001-0062');
  assert.equal(gift.sources.chongzhen[0],'p-002-0005');
  assert.match(gift.sources.lead.wanli,/一疋彩色緞子/);
  assert.match(gift.sources.lead.chongzhen,/一匹彩色段子/);
  assert.equal(gift.sources.quotes.chongzhen,'武松倒覺過意不去');
});
function reverse(edition,chapter,hash,origin) {
  const window=load(routes[edition+'-'+chapter]);
  const element=()=>({children:[],setAttribute(k,v){this[k]=v;},append(...nodes){this.children.push(...nodes);}});
  const nodes={
    'comic-entry':{dataset:{edition,chapter},href:'https://example.org/base/jinpingmei/comic/'+chapter+'/'},
    'return-origin':{hidden:true},[hash]:{after(...links){this.links=links;}}
  };
  const document={getElementById:id=>nodes[id],createElement:element};
  const location={search:'?frame='+origin+'&comicPage=999&panel=999',hash:'#'+hash};
  runInNewContext(read('assets/js/jinpingmei-comic-source.js'),{document,window,location,URL,URLSearchParams});
  return {back:nodes['return-origin'],links:nodes[hash].links};
}
test('崇禎本第二回回到漫畫第一回，舊頁碼失效也能回到指定格，保留同段其他格',()=>{
  const {back,links}=reverse('chongzhen','002','p-002-0005','jpm-001-0038');
  assert.equal(back.hidden,false);
  assert.equal(back.href,'https://example.org/base/jinpingmei/comic/001/?panel=5&frame=jpm-001-0038#ch1-p25');
  assert.equal(links.length,1);
  const [summary,group]=links[0].children;
  assert.equal(summary.textContent,undefined);
  assert.match(summary['aria-label'],/回到原畫格/);
  assert.equal(group.children[0].href,back.href);
  assert.ok(group.children.some(a=>a.href===back.href));
  for(const id of ['jpm-001-0051','jpm-001-0039'])assert.ok(group.children.some(a=>a.href.includes('frame='+id)));
  assert.equal(reverse('wanli','002','p-002-0005','jpm-001-0038').back.hidden,true);
});
test('有固定編號的備份按編號還原，拒絕錯回或不存在的畫格',()=>{
  const panels=buildPanels(load([1,2]).comicChapters);
  const mark={id:'jpm-001-0038',n:1,page:3,panel:1};
  const data={format:'swanky.comic.backup.v1',bookmarks:[],favorites:[mark],finished:[]};
  const restored=readBackup(data,panels).favorites[0];
  assert.deepEqual(restored,{...mark,page:25,panel:5,image:'ch1/insert-silk.jpg'});
  assert.deepEqual(readBackup({...data,favorites:[{n:1,page:25,panel:2}]},panels).favorites[0],restored);
  for(const invalid of [{n:2},{id:'missing'}])
    assert.throws(()=>readBackup({...data,favorites:[{...mark,...invalid}]},panels));
});

test('第五十三回跨回參讀可從崇禎本抱回孩子和第五十五回交銀反查',()=>{
  for (const [chapter,anchor,id] of [
    ['052','p-052-0041','jpm-053-0001'],
    ['055','p-055-0004','jpm-053-0034']
  ]) {
    const {back}=reverse('chongzhen',chapter,anchor,id);
    assert.equal(back.hidden,false);
    assert.ok(back.href.includes('/053/?')&&back.href.includes('frame='+id));
  }
});

test('補格不讓舊收藏跳到插圖，舊畫格與新增格可各自還原',()=>{
  const panels=buildPanels(load([1]).comicChapters);
  for(const [page,no,newPanel] of [[18,'0028',3],[25,'0038',5],[31,'0047',3]]){
    const data={format:'swanky.comic.backup.v1',bookmarks:[],finished:[],favorites:[{n:1,page,panel:2}]};
    const saved=readBackup(data,panels).favorites[0];
    assert.equal(saved.id,'jpm-001-'+no);
    assert.equal(saved.panel,newPanel);
    const inserted=panels.get('1-'+page+'-2');
    data.favorites[0].id=inserted.id;
    assert.equal(readBackup(data,panels).favorites[0].image,inserted.image);
  }
});
test('插圖存在，畫格編號與回次相符，舊位置不可重複',()=>{
  for (const [n,book] of Object.entries(load(Object.values(JSON.parse(read('_data/jinpingmei_comic.json')).chapters).map(c=>c.number)).comicChapters)){
    for(const page of book.pages){
      const saved=new Set();
      for(const frame of page.panels){
        assert.equal(Number(frame.id.split('-')[1]),Number(n));
        if(frame.legacyPanel){
          assert.ok(!saved.has(frame.legacyPanel));
          saved.add(frame.legacyPanel);
        }
        if(frame.image.includes('/insert-')){
          const jpg=readFileSync(new URL('../assets/jinpingmei-comic/'+frame.image,import.meta.url));
          assert.equal(jpg.readUInt16BE(),0xffd8);
          assert.equal(jpg.readUInt16BE(jpg.length-2),0xffd9);
        }
      }
    }
  }
});

test('共用原文欄預設讀全文，兩版摘句保留複製出處和逐格回跳',()=>{
  const html=read('_layouts/jinpingmei-comic.html');
  const pair=read('_includes/book/parallel.html');
  const code=read('assets/js/book-parallel.js');
  assert.match(html,/include book\/comic-reader\.html/);
  assert.doesNotMatch(html,/id="(?:parallel|edition)"/);
  assert.match(pair,/data-pair-ed=/);
  assert.match(pair,/data-pair-compare aria-pressed="false"/);
  assert.match(code,/setMode\(false\)/);
  assert.match(code,/button.id = 'copy-sources'/);
  assert.match(code,/navigator.clipboard.writeText/);
  assert.match(code,/frame.href/);
  assert.match(code,/relation\(r\), chapter\(r.chapter\), para\(r.id\), r.href/);
});
test('第十三、二十二、三十三回插格保留歷史收藏位置',()=>{
  const panels=buildPanels(load([13,22,33]).comicChapters);
  for(const [n,page,panel,no] of [[13,18,2,24],[22,3,1,4],[33,10,1,17],[33,10,2,18]]){
    const data={format:'swanky.comic.backup.v1',bookmarks:[],finished:[],favorites:[{n,page,panel}]};
    const saved=readBackup(data,panels).favorites[0];
    assert.equal(Number(saved.id.slice(-4)),no);
    assert.equal(saved.panel,panel+1);
  }
});
test('乳餅跨兩段、撥浪鼓先於哭聲、十六歲是西門慶說的',()=>{
  const books=load([35,59,62]).comicChapters;
  const frame=(n,k)=>books[n].pages.flatMap(p=>p.panels).find(f=>Number(f.id.slice(-4))===k);
  assert.equal(frame(62,11).sources.chongzhen.join(','),'p-062-0007,p-062-0008');
  assert.doesNotMatch(frame(59,88).text,/哭/);
  assert.match(frame(59,89).text,/哭/);
  assert.match(frame(35,34).sources.note,/西門慶/);
});

test('第九回誤打李外傳，旁白和眾人對白分行',()=>{
  const frame=load([9]).comicChapters[9].pages[28].panels[2];
  assert.equal(frame.id,'jpm-009-0040');
  assert.deepEqual(frame.text.split('\n'),[
    '武松又踢了兩腳，李外傳斷了氣。',
    '眾人：「都頭，此人不是西門慶，錯打了他。」',
  ]);
});

test('人物對照每人使用一幅獨立方形特寫',()=>{
  const page=read('jinpingmei/comic/cast/index.html');
  const keys=Array.from(page.matchAll(/^    portrait: ([a-z-]+)$/gm),m=>m[1]);
  assert.equal(keys.length,10);
  assert.equal(new Set(keys).size,keys.length);
  const files=new Set();
  for(const key of keys){
    const bytes=readFileSync(new URL('../assets/jinpingmei-comic/cast/'+key+'.webp',import.meta.url));
    const header=bytes.toString('ascii',8,16);
    assert.match(header,/^WEBPVP8[ X]$/);
    const extended=header.endsWith('X');
    const w=extended?bytes.readUIntLE(24,3)+1:bytes.readUInt16LE(26)&0x3fff;
    const h=extended?bytes.readUIntLE(27,3)+1:bytes.readUInt16LE(28)&0x3fff;
    assert.ok(w===h&&w>=960,key);
    files.add(bytes.toString('base64'));
  }
  assert.equal(files.size,keys.length);
});

test('第四回相吻格保留兩版韻文、前文與門外情節，從韻文能回到這一格',()=>{
  const frame=load([4]).comicChapters[4].pages[7].panels[0];
  assert.equal(frame.id,'jpm-004-0010');
  for(const [edition,number] of [['wanli',7],['chongzhen',6]]){
    const ids=[0,1,2].map(delta=>'p-004-000'+(number-delta));
    assert.deepEqual(Array.from(frame.sources[edition]),ids);
    assert.ok(frame.text.includes(frame.sources.quotes[edition]));
    const {back}=reverse(edition,'004',ids[0],frame.id);
    assert.match(back.href,/frame=jpm-004-0010#ch4-p8$/);
  }
});
import {verse} from '../assets/js/jinpingmei-verse.js';
test('百回兩本只在有漫畫、專繪或補畫的段落插圖',()=>{
  const reader=read('assets/js/jinpingmei-leaves.js');
  assert.doesNotMatch(reader,/jinpingmei-ink|data:image|painting\(/);
  const books=load(Array.from({length:100},(_,i)=>i+1)).comicChapters;
  for(const edition of ['wanli','chongzhen']){
    let count=0,plates=0,plain=0;
    for(let n=1;n<=100;n++){
      const html=read('_jinpingmei/'+(edition==='wanli'?'':'chongzhen-')+String(n).padStart(3,'0')+'.html');
      const anchors=new Set();
      for(const chapter of routes[edition+'-'+String(n).padStart(3,'0')]){
        for(const page of books[chapter].pages)for(const frame of page.panels){
          for(const id of frame.sources[edition]||[])anchors.add(id);
        }
      }
      for(const [,id] of html.matchAll(/<p id="(p-\d+-\d+)">/g)){
        if(verse(edition,id))plates++;
        else if(!anchors.has(id))plain++;
        count++;
      }
    }
    assert.deepEqual([count,plates,plain],edition==='wanli'?[3731,28,1424]:[2648,24,729]);
  }
  assert.equal(verse('wanli','p-013-0021').file,verse('chongzhen','p-013-0016').file);
  assert.equal(verse('chongzhen','p-013-0021'),null);
});

test('崇禎本第二回開頭留白，指定畫格可換圖，載入全敗只留原文',()=>{
  const element=()=>({
    dataset:{},style:{},children:[],classList:{toggle(){}},
    setAttribute(k,v){this[k]=v},addEventListener(){},append(...nodes){this.children.push(...nodes)},
    before(figure){this.figure=figure},remove(){this.removed=true}
  });
  const entries=['0001','0002','0014'].map(s=>({...element(),id:'p-002-'+s}));
  const button={...element(),dataset:{edition:'chongzhen',base:'/comic/',images:'/gallery/'}};
  const nodes={illustrate:button,'chapter-body':{...element(),querySelectorAll:()=>entries},
    'reader-options':{...element(),parentElement:element()}};
  const document={getElementById:id=>nodes[id]||element(),createElement:element,body:element(),addEventListener(){}};
  const location={href:'https://example.org/?art=1&frame=jpm-002-0016',hash:''};
  const window=load(routes['chongzhen-002']);
  runInNewContext(read('assets/js/jinpingmei-leaves.js').replace(/^import .*;$/gm,''),{verse,window,document,location,URL});
  assert.ok(!entries[0].figure&&!entries[1].figure);
  const figure=entries[2].figure;
  const [expand,caption]=figure.children;
  const [img]=expand.children;
  const [,,jump,next]=caption.children;
  assert.match(jump.href,/jpm-002-0016$/);
  assert.equal(next.textContent,'換圖 4／5');
  next.onclick();
  assert.match(jump.href,/jpm-002-0052$/);
  img.onerror();
  assert.match(jump.href,/jpm-002-0015$/);
  img.onerror();
  assert.match(jump.href,/jpm-002-0054$/);
  img.onerror();
  assert.match(jump.href,/jpm-002-0055$/);
  assert.match(next.textContent,/／2$/);
  img.onerror();
  assert.ok(next.removed);
  assert.match(img.src,/\.webp$/);
  img.onerror();
  assert.ok(figure.removed);
});

test('補戲後仍可由舊頁格找到原格，兩版分開定位新畫格',()=>{
  for(const [n,page,old,newId] of [[19,32,40,42],[31,2,4,41],[34,5,8,41],[89,2,4,49]]){
    const panels=buildPanels(load([n]).comicChapters);
    assert.equal(Number(panels.legacy.get(n+'-'+page+'-2').id.slice(-4)),old);
    assert.equal(Number(panels.get(n+'-'+page+'-2').id.slice(-4)),newId);
  }
  for(const [n,no,w,z] of [[2,54,12,14],[2,55,12,14],[62,97,11,11],[89,49,5,8],[92,57,32,28]]){
    const serial=String(n).padStart(3,'0');
    const id='jpm-'+serial+'-'+String(no).padStart(4,'0');
    for(const [ed,p] of [['wanli',w],['chongzhen',z]]){
      const {back}=reverse(ed,serial,'p-'+serial+'-'+String(p).padStart(4,'0'),id);
      assert.equal(new URL(back.href).searchParams.get('frame'),id);
    }
  }
});

test('結拜和白絹以崇禎本為主，詞話本只作參讀，舊格仍可定位',()=>{
  const chapters=load([1,54,79]).comicChapters;
  const panels=n=>chapters[n].pages.flatMap(page=>page.panels);
  const find=(n,id)=>panels(n).find(f=>f.id===id);
  const home=find(1,'jpm-001-0064');
  assert.equal(home.sources.contextEdition,'wanli');
  assert.deepEqual([...home.sources.wanli],['p-010-0021']);
  assert.ok(home.sources.chongzhen.includes('p-001-0039'));
  assert.equal(find(54,'jpm-054-0058').sources.contextEdition,'wanli');
  assert.equal(find(79,'jpm-079-0001').legacyPanel,1);
  assert.equal(find(79,'jpm-079-0002').legacyPanel,2);
  assert.equal(find(1,'jpm-001-0005').legacyPanel,1);
  assert.equal(panels(79)[0].id,'jpm-079-0077');
});
