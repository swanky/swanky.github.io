// node tests/book-follow.browser.cjs --root _site --gallery ../comic-gallery-books
// Use a local checkout of swanky/comic-gallery (books branch) for chapter 3.
// Local-only browser checks. References below come from ch13/book.js and c003.json,
// not from the reader's own reverse lookup. Choose unambiguous paragraphs.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {values} = require('node:util').parseArgs({options:{
  root:{type:'string',default:'_site'}, gallery:{type:'string',default:'../comic-gallery-books'}
}});
const root = fs.realpathSync(values.root);
const gallery = fs.realpathSync(values.gallery);
assert(fs.existsSync(path.join(gallery,'honglou','003')), 'Missing honglou/003 under --gallery');
const origin = 'https://paired.invalid';
const follow = '#book-pair [data-pair-follow]';
const body = '#book-pair .pair-body';
const jpm = {book:'jinpingmei',num:'013',points:[
  [12,'jpm-013-0017',13], [18,'jpm-013-0022',17], [20,'jpm-013-0026',20]
]};
const hl = {book:'honglou',num:'003',points:[
  [9,'22',22], [11,'28',28], [18,'35',35]
]};
const pid = (work,p) => 'p-'+work.num+'-'+String(p).padStart(4,'0');
const passage = (work,p) => '.pair-p[data-passage="'+pid(work,p)+'"]';
const card = id => '.pair-frame[data-frame="'+id+'"]';
function playwright() {
  try { return require('playwright') } catch {
    return require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright'));
  }
}
async function route(r) {
  const u = new URL(r.request().url());
  let base, name;
  if (u.origin===origin) {
    base=root;
    name=decodeURIComponent(u.pathname);
  } else if (u.origin==='https://raw.githubusercontent.com' && u.pathname.startsWith('/swanky/comic-gallery/books/honglou/')) {
    base=gallery;
    name=u.pathname.slice('/swanky/comic-gallery/books'.length);
  } else return r.abort();
  const file=path.resolve(base,'.'+name+(name.endsWith('/')?'index.html':''));
  if (!file.startsWith(base+path.sep) || !fs.statSync(file,{throwIfNoEntry:false})?.isFile()) return r.abort();
  return r.fulfill({path:file});
}
async function open(page,w,comic) {
  await page.goto(origin+'/'+w.book+(comic?'/comic/':'/text/')+w.num+'/',{waitUntil:'load',timeout:12000});
  if (!await page.locator('#book-pair').isVisible()) {
    await page.locator((comic?'.reader-links':'.reading-entry')+' [data-pair-open]').click();
  }
  await page.locator(body+' '+(comic?'.pair-p':'.pair-frame[data-frame]')).first().waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(260);
  assert.equal(await page.locator(follow).getAttribute('aria-pressed'),'true','following should start enabled');
}
async function wheelRail(page,selector) {
  // A real wheel event distinguishes reader input from programmatic alignment.
  const s=body+' '+selector;
  const delta=()=>page.locator(s).evaluate(el=>el.getBoundingClientRect().top-el.closest('.pair-body').getBoundingClientRect().top-12);
  const box=await page.locator(body).boundingBox();
  await page.mouse.move(box.x+box.width*.53,box.y+Math.min(box.height*.5,160));
  await page.mouse.wheel(0,Math.round(await delta()));
  await page.waitForTimeout(350);
  const first=await delta();
  await page.waitForTimeout(280);
  const later=await delta();
  assert(Math.abs(first)<3 && Math.abs(later)<3,selector+' moved away from +12px: '+JSON.stringify({first,later}));
}
async function wheelMain(page,id) {
  const {x,y,delta}=await page.locator('[data-pair-id="'+id+'"]').evaluate(el=>{
    const rect=el.getBoundingClientRect(), pane=document.querySelector('#book-pair');
    const height=innerWidth>=960?innerHeight:pane.getBoundingClientRect().top;
    const line=Math.min(height*.35,240);
    return {x:rect.left+rect.width*.4,y:Math.max(80,line),delta:rect.top-line+Math.min(65,rect.height/3)};
  });
  await page.mouse.move(x,y);
  await page.mouse.wheel(0,Math.round(delta));
  await page.waitForTimeout(350);
}
async function state(page) {
  return page.evaluate(()=>{
    const $=s=>document.querySelector(s), reader=$('#reader'), url=new URL(location.href);
    const at=reader?.dataset.currentFrame, here=$('.pair-current'), pane=$('#book-pair');
    const bottom=innerWidth>=960?innerHeight:pane.getBoundingClientRect().top;
    const rect=here?.getBoundingClientRect(), rail=$('.pair-body');
    const h=rail.getBoundingClientRect();
    const hits=[...rail.querySelectorAll('.pair-hit')];
    return {
      at,selected:here?.dataset.pairId||here?.id,shown:!!rect&&rect.bottom>55&&rect.top<bottom,
      frame:reader?.dataset.work==='jinpingmei'?url.searchParams.get('frame'):url.hash.slice(7),
      hash:url.hash,panel:url.searchParams.get('panel'),progress:$('#chapter-progress')?.value,
      enabled:$('[data-pair-follow]').getAttribute('aria-pressed')==='true',
      hits:hits.map(el=>el.dataset.passage||el.dataset.frame),
      visible:hits.some(el=>{const r=el.getBoundingClientRect();return r.bottom>h.top&&r.top<h.bottom}),
      message:$('.pair-status').textContent,rail:rail.scrollTop,top:scrollY
    };
  });
}
async function verify(page,w,[p,id,pos]) {
  const s=await state(page), detail=JSON.stringify(s);
  assert.equal(s.at,id,detail);
  assert.equal(s.frame,id,detail);
  assert.equal(s.selected,id,detail);
  assert.equal(s.progress,pos,detail);
  if(w===jpm) {
    assert.equal(s.hash,'#ch13-p'+pos,detail);
    assert.equal(Number(s.panel),1,detail);
  }
  assert(s.enabled&&s.shown&&s.visible&&s.hits.includes(pid(w,p)),detail);
  return s;
}
async function comic(page,w) {
  await open(page,w,true);
  const [a,b,c]=w.points;
  await wheelRail(page,passage(w,a[0]));
  const before=await verify(page,w,a);
  await wheelRail(page,passage(w,14));
  const gap=await state(page);
  assert(gap.enabled && !gap.selected && !gap.hits.length && gap.at===before.at && gap.progress===before.progress && gap.frame===before.frame &&
    Math.abs(gap.top-before.top)<3 && /(?:無|沒|未).*(?:對應|配圖|畫格|漫畫)/u.test(gap.message),'unillustrated '+JSON.stringify(gap));
  await wheelRail(page,passage(w,b[0]));
  const joined=await verify(page,w,b);
  await page.locator(follow).click();
  assert.equal(await page.locator(follow).innerText(),'恢復跟隨');
  await wheelRail(page,passage(w,c[0]));
  const paused=await state(page);
  assert(!paused.enabled && paused.at===joined.at && Math.abs(paused.top-joined.top)<3,'pause rail '+JSON.stringify(paused));
  await wheelMain(page,a[1]);
  const independent=await state(page);
  assert(!independent.enabled && independent.at===a[1] && Math.abs(independent.rail-paused.rail)<3,'pause main '+JSON.stringify(independent));
  await page.locator(follow).click();
  await page.waitForTimeout(300);
  assert((await state(page)).enabled,'resume following');
  assert.equal(await page.locator(follow).innerText(),'跟隨閱讀');
  await wheelMain(page,c[1]);
  await verify(page,w,c);
  return 'mapped '+a[0]+'→'+a[1]+', 14 unmapped, '+b[0]+'→'+b[1]+', pause both ways, resume '+c[1]+'→'+c[0];
}
async function novel(page,w) {
  await open(page,w,false);
  for (const [p,id] of [w.points[0],w.points[2]]) {
    await wheelRail(page,card(id));
    const s=await state(page);
    assert(s.enabled && s.selected===pid(w,p) && s.shown && s.hits.includes(id) && s.visible,'novel '+JSON.stringify(s));
  }
  return 'comic cards 22→paragraph 9, 35→paragraph 18';
}
(async()=>{
  const exe=process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const browser=await playwright().chromium.launch({headless:true,executablePath:fs.existsSync(exe)?exe:undefined,
    args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
  let passed=0;
  console.log('root='+root+' gallery='+gallery);
  try {
    for (const width of [390,1280]) for (const [test,w] of [[comic,jpm],[comic,hl],[novel,hl]]) {
      const page=await browser.newPage({viewport:{width,height:width===390?844:900},isMobile:width===390,hasTouch:width===390,serviceWorkers:'block'});
      const label=width+' '+w.book+' '+test.name, errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.setDefaultTimeout(4200);
      await page.route('**/*',route);
      try {
        const detail=await test(page,w);
        assert.deepEqual(errors,[]);
        console.log('PASS',label,detail); passed++;
      } catch (error) {
        console.error('FAIL',label,error.message.slice(0,480),errors);
        console.error(await state(page).catch(()=>{}));
      } finally { await page.close() }
    }
  } finally { await browser.close() }
  console.log('two-way '+passed+'/6');
  if(passed!==6) process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1});
