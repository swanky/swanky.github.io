import {verse} from './jinpingmei-verse.js?v=3';
const body=document.getElementById('chapter-body'), button=document.getElementById('illustrate');
const byId=id=>document.getElementById(id);
const entries=Array.from(body.querySelectorAll('p[id^="p-"]'));
const ed=button.dataset.edition;

const base=button.dataset.base;
const panels=new Map();
for(const [n,book] of Object.entries(window.comicChapters||{})){
  for(const page of book.pages)for(const frame of page.panels){
    for(const anchor of frame.sources?.[ed]||[]){
      if(!panels.has(anchor))panels.set(anchor,[]);
      panels.get(anchor).push({frame,n});
    }
  }
}
const param=new URL(location.href);
const artKey='jpm-illuminated';
function pref(key){try{return localStorage.getItem(key)}catch{return null}}
function put(key,value){try{localStorage.setItem(key,value);return true}catch{return false}}
function make(tag,text){const e=document.createElement(tag);if(text)e.textContent=text;return e}
const options=byId('reader-options'), actions=byId('reader-actions');
const tools=options.parentElement;
function closeOptions(restore){
  options.setAttribute('aria-expanded','false');
  if(restore)options.focus({preventScroll:true});
}
options.onclick=()=>options.setAttribute('aria-expanded',String(options.getAttribute('aria-expanded')!=='true'));
document.addEventListener('click',event=>{
  if(!tools.contains(event.target))closeOptions(false);
});
tools.addEventListener('focusout',event=>{
  if(event.relatedTarget&&!tools.contains(event.relatedTarget))closeOptions(false);
});
tools.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&options.getAttribute('aria-expanded')==='true'){
    event.stopPropagation();closeOptions(true);
  }
});
actions.addEventListener('click',event=>{
  if(event.target.closest('a,button')&&options.offsetWidth)closeOptions(true);
},true);
const strips=[];
const owners=new Map(), references=[];
// Walk this edition in reading order. The first paragraph that cites an
// image owns the only copy, including images behind a 換圖 button.
function uniqueChoices(id){
  const choices=[], shared=[];
  const seen=new Set();
  for(const item of panels.get(id)||[]){
    const file=item.frame.image.replace(/\.jpg$/,'.webp');
    if(seen.has(file))continue;
    seen.add(file);
    const owner=owners.get(file);
    if(owner)shared.push(owner);
    else {
      item.owner={id,frame:item.frame.id};
      owners.set(file,item.owner);
      choices.push(item);
    }
  }
  return {choices,shared};
}
function crossReferences(p,shared){
  const multi=shared.length>1;
  const nav=make(multi?'details':'div');
  nav.className='jpm-shared-art';
  nav.dataset.passage=p.id;
  const summary=multi&&make('summary','回看前文配圖（'+shared.length+' 張）');
  if(summary)nav.append(summary);
  for(const owner of shared){
    const paragraph='第 '+Number(owner.id.slice(-4))+' 段';
    const jump=make('button');
    const label=multi?make('span'):jump;
    if(multi)jump.append(label,make('span',owner.alt));
    owner.update.push(position=>{
      jump.disabled=!position;
      label.textContent=!position?paragraph+'的圖未載入'
        :multi?paragraph+'・圖 '+position:'看'+paragraph+'的圖 ↑';
    });
    owner.refresh();
    jump.type='button';
    jump.dataset.figure=owner.frame;
    jump.onclick=()=>{
      if(!owner.show()){
        jump.textContent='圖片暫時無法載入';
        return;
      }
      if(multi)nav.open=false;
      const back=make('button','回到第 '+Number(p.id.slice(-4))+' 段 ↓');
      back.type='button';
      back.dataset.backToText='';
      back.onclick=()=>{
        (summary||jump).focus({preventScroll:true});
        p.scrollIntoView({block:'start',behavior:'instant'});
        back.remove();
      };
      owner.caption.querySelector?.('[data-back-to-text]')?.remove();
      owner.caption.append(back);
    };
    nav.append(jump);
  }
  p.before(nav);
  references.push(nav);
}
const zoom=make('dialog'), enlarged=make('img'), closeZoom=make('button','關閉大圖');
zoom.id='jpm-zoom';
zoom.setAttribute('aria-label','段落插圖');
closeZoom.type='button';
zoom.append(closeZoom,enlarged);
document.body.append(zoom);
zoom.onclick=event=>{if(event.target===zoom||event.target===closeZoom)zoom.close()};
zoom.onclose=()=>enlarged.removeAttribute('src');
function showImage(img){
  enlarged.alt=img.alt;
  enlarged.src=img.src;
  zoom.showModal();
  zoom.scrollLeft=(zoom.scrollWidth-zoom.clientWidth)/2;
  zoom.scrollTop=0;
}
function addArt(p){
  const id=p.id, special=verse(ed,id);
  const {choices,shared}=uniqueChoices(id);
  if(shared.length)crossReferences(p,shared);
  const related=({frame})=>Boolean(frame.sources.relation&&ed===(frame.sources.contextEdition||'chongzhen'));
  choices.sort((a,b)=>Number(related(a))-Number(related(b)));
  if(special)choices.push({special});
  if(!choices.length)return;
  const figure=make('figure'),img=make('img'),caption=make('figcaption');
  figure.className='jpm-plate';figure.dataset.for=id;
  const src=make('a','第 '+Number(id.slice(-4))+' 段');
  src.href='#'+id;
  const note=make('span');
  const jump=make('a');
  const expand=make('button');
  expand.className='jpm-enlarge';
  expand.type='button';
  expand.onclick=()=>showImage(img);
  expand.append(img);
  img.loading='lazy';img.decoding='async';
  const requested=choices.findIndex(({frame})=>frame?.id===param.searchParams.get('frame'));
  const preferred=choices.findIndex(({frame})=>frame?.id==='jpm-004-0010');
  let at=requested>=0 ? requested : special ? choices.length-1 : Math.max(0,preferred);
  function draw(){
    img.onerror=()=>{
      const [failed]=choices.splice(at,1);
      // Keep every backlink in sync with 換圖 when a failed image drops out.
      failed.owner?.refresh();
      for(const item of choices)item.owner?.refresh();
      if(!choices.length){figure.remove();return}
      at%=choices.length;
      draw();
    };
    const item=choices[at];
    figure.dataset.frame=item.frame?.id||'';
    jump.hidden=!item.frame;
    if(item.frame){
      const {frame,n}=item;
      img.style.aspectRatio=frame.width+' / '+frame.height;
      img.alt=frame.alt;
      img.src=button.dataset.images+frame.image.replace(/\.jpg$/,'.webp');
      note.textContent=related(item)?'漫畫參讀':'對應漫畫';
      jump.textContent='讀這格 ↗';
      jump.href=base+String(n).padStart(3,'0')+'/?frame='+frame.id;
    }else{
      img.style.aspectRatio='3 / 2';
      img.src=button.dataset.images+special.file;
      const label=special.supplement?'補畫':'插圖';
      img.alt=label+'，'+special.alt;
      note.textContent=label+' · '+special.title;
    }
    expand.setAttribute('aria-label','放大插圖，'+img.alt);
    if(choices.length>1)next.textContent='換圖 '+(at+1)+'／'+choices.length;
    else next.remove();
  }
  const next=make('button');next.type='button';
  next.onclick=()=>{at=(at+1)%choices.length;draw()};
  caption.append(src,note,jump,next);
  figure.append(expand,caption);
  for(const item of choices){
    if(!item.owner)continue;
    item.owner.update=[];
    item.owner.refresh=()=>{
      const position=choices.indexOf(item)+1;
      for(const update of item.owner.update)update(position);
    };
    item.owner.alt=item.frame.alt;
    item.owner.caption=caption;
    item.owner.show=()=>{
      const index=choices.indexOf(item);
      if(index<0||!figure.isConnected)return false;
      if(index!==at){at=index;draw()}
      expand.focus({preventScroll:true});
      figure.scrollIntoView({block:'start',behavior:'instant'});
      return true;
    };
  }
  p.before(figure);strips.push(figure);
  draw();
}
function illustrate(on){
  if(on&&!strips.length)entries.forEach(addArt);
  for(const f of strips)f.hidden=!on;
  for(const nav of references)nav.hidden=!on;
  button.setAttribute('aria-pressed',String(on));
  button.textContent=on?'回純文字':'圖文逐段讀';
  body.classList.toggle('jpm-illustrated',on);
}
if(param.searchParams.has('art'))put(artKey,param.searchParams.get('art')==='1');
illustrate(param.searchParams.has('art')?param.searchParams.get('art')==='1':pref(artKey)==='true');
button.hidden=false;
function setInline(on){
  if(button.getAttribute('aria-pressed')===String(on))return;
  // Anchor the current paragraph even when dozens of plates above it change height.
  const top=tools.closest('header').getBoundingClientRect().bottom+12;
  const anchor=body.getBoundingClientRect().top<=top && entries.find(p=>p.getBoundingClientRect().bottom>top);
  const before=anchor&&anchor.getBoundingClientRect().top;
  const y=before>top+50?top:before;
  illustrate(on);
  if(anchor)window.scrollBy({top:anchor.getBoundingClientRect().top-y,behavior:'instant'});
}
// Temporarily hide the existing figures, preserving their selected images.
let paired=false, restoreInline=false;
function pauseInline(){
  if(paired)return;
  paired=true;
  restoreInline=button.getAttribute('aria-pressed')==='true';
  if(restoreInline)setInline(false);
}
document.addEventListener('pair:open',pauseInline);
document.addEventListener('pair:close',()=>{
  if(!paired)return;
  paired=false;
  if(restoreInline)setInline(true);
});
if(document.body.classList.contains?.('pair-open'))pauseInline();
button.onclick=()=>{
  // Closing the pane can restore the figures synchronously. Keep the intent
  // from before dispatch so this same click cannot toggle them off again.
  const on=paired||button.getAttribute('aria-pressed')!=='true';
  if(paired)document.dispatchEvent(new CustomEvent('pair:read-inline'));
  setInline(on);
  put(artKey,on);
  param.searchParams.set('art',on?'1':'0');param.hash=location.hash;
  history.replaceState(history.state,'',param);
};
if(param.searchParams.get('art')==='1'&&/^#p-\d+-\d+$/.test(location.hash)){
  const target=strips.find(f=>f.dataset.for===location.hash.slice(1));
  if(target)window.addEventListener('load',()=>requestAnimationFrame(()=>{
    if(!target.hidden&&target.isConnected&&target.dataset.for===location.hash.slice(1))target.scrollIntoView({behavior:'instant'});
  }),{once:true});
}
// Reading settings are shared across both transcriptions. Notes keep their edition.
const pad=byId('jpm-pad'),notesKey='jpm-quotations-v1';
function notes(){
  try{
    const list=JSON.parse(pref(notesKey));
    return Array.isArray(list)?list.filter(row=>row&&['wanli','chongzhen'].includes(row.ed)&&/^p-\d{3}-\d{4}$/.test(row.id)&&typeof row.quote==='string'&&typeof row.note==='string'):[];
  }catch{return []}
}
function citation(row){
  const n=row.id.slice(2,5), ref=(row.ed==='wanli'?'詞話本':'崇禎本')+' 第 '+Number(n)+' 回第 '+Number(row.id.slice(-4))+' 段';
  return [ref,new URL(button.dataset.text+(row.ed==='wanli'?'':'chongzhen/')+n+'/#'+row.id,location.href).href];
}
function library(){
  const list=byId('jpm-saved');list.replaceChildren();
  const all=notes();byId('jpm-export').disabled=!all.length;
  if(!all.length)list.textContent='在原文裡選一句話，就能把想法和出處一起存下來。';
  all.forEach(row=>{
    const article=make('article'), [ref,href]=citation(row);
    const link=make('a',ref);link.href=href;
    link.onclick=()=>pad.close();
    const del=make('button','刪除');
    del.onclick=()=>{
      if(!confirm('刪除這則札記？'))return;
      const copy=notes(),j=copy.findIndex(item=>item.key===row.key);
      if(j>=0){copy.splice(j,1);if(put(notesKey,JSON.stringify(copy)))library();else byId('jpm-msg').textContent='沒有刪除，請確認瀏覽器儲存設定。'}
    };
    article.append(link,make('blockquote',row.quote),make('p',row.note),del);list.append(article);
  });
}
let pending=null;
const add=byId('jpm-save-selection');
document.addEventListener('selectionchange',()=>{
  if(pad.open)return;
  const selection=window.getSelection();
  pending=null;add.hidden=true;
  if(!selection.rangeCount||selection.isCollapsed)return;
  const r=selection.getRangeAt(0);
  const closest=node=>(node.nodeType===1?node:node.parentElement)?.closest('p[id^="p-"]');
  const p=closest(r.startContainer);
  if(!p||p!==closest(r.endContainer)||!body.contains(p))return;
  const quote=r.toString().trim();
  if(!quote)return;
  pending={id:p.id,quote,ed};
  add.hidden=false;
});
add.onpointerdown=e=>e.preventDefault();
function openPad(row){
  pending=row;
  byId('jpm-compose').hidden=!row;
  byId('jpm-quote').textContent=row?row.quote:'';
  byId('jpm-msg').textContent='';
  library();pad.showModal();
}
add.onclick=()=>{if(pending)openPad(pending)};
byId('jpm-notes').hidden=false;
byId('jpm-notes').onclick=()=>openPad(null);
byId('jpm-dismiss').onclick=()=>pad.close();
pad.onclose=()=>{add.hidden=true;pending=null;byId('jpm-thought').value=''};
byId('jpm-save').onclick=()=>{
  if(!pending)return;
  const note=byId('jpm-thought');
  const item={...pending,note:note.value,key:Date.now()+'-'+Math.random()};
  if(!put(notesKey,JSON.stringify([item,...notes()]))){byId('jpm-msg').textContent='瀏覽器無法儲存，請先複製這則札記。';return}
  note.value='';pending=null;byId('jpm-compose').hidden=true;library();
  byId('jpm-msg').textContent='已存到這個瀏覽器。';
};
byId('jpm-export').onclick=()=>{
  const content=notes().map(row=>[...citation(row),row.quote,row.note].join('\n')).join('\n\n');
  const a=make('a');a.href=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));
  a.download='金瓶梅閱讀札記.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
};
