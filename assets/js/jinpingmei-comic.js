(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const reader = byId('reader');
  const params = new URLSearchParams(location.search);
  const requestedChapter = Number(reader.dataset.chapter);
  const root = reader.dataset.base;
  const available = reader.dataset.chapters.split(',').map(Number);
  const chapterIndex = available.indexOf(requestedChapter);
  const data = window.comicChapters;
  if (!data?.[requestedChapter]?.pages?.length || chapterIndex < 0) {
    byId('error').hidden = false;
    byId('options').hidden = true;
    document.querySelectorAll('.reader-links button,.reader-links label,#returntop,#chapter-progress').forEach(el => { el.hidden=true; });
    byId('retry-comic').onclick=()=>location.reload();
    return;
  }
  const pages=[], sections=[];
  function chapterName(n) {
    const digits='零一二三四五六七八九', units=['','十','百','千'];
    const places=String(n).split('');
    if(places.length>units.length)return '第'+n+'回';
    let label='',zero=false;
    places.forEach((place,i)=>{
      const digit=Number(place),power=places.length-i-1;
      if(!digit){zero=true;return;}
      if(zero)label+=digits[0];
      if(i!==0||digit!==1||power!==1)label+=digits[digit];
      label+=units[power];zero=false;
    });
    return '第'+label+'回';
  }
  const chapterTitle=n=>chapterName(n)+'　'+String(data[n].title||'').replace(/^第[零〇一二三四五六七八九十百千萬兩\d]+回[\s　．・、，：:]*/,'');
  const chapterUrl = n => root + String(n).padStart(3, '0') + '/';
  const sourcePath = reader.dataset.source;
  const previous=available[chapterIndex-1], following=available[chapterIndex+1];
  for (const n of available) byId('chapter').add(new Option(chapterName(n), String(n)));
  data[requestedChapter].pages.forEach((entry, i) => pages.push({n: requestedChapter, page: i+1, entry}));
  const key = 'swanky.comic.chapter.v2.' + requestedChapter;
  let memory = {};
  try {
    memory = JSON.parse(localStorage.getItem(key) || 'null');
    if (!memory) {
      const old = JSON.parse(localStorage.getItem('swanky.jinpingmei.comic-reader.early-chapters.v1') || 'null');
      memory = old?.n === requestedChapter ? old : {};
    }
  } catch { memory = {}; }
  function lookup(n,p) {return pages.findIndex(item=>item.n===Number(n)&&item.page===Number(p));}
  function fragment() {
    if(location.hash==='#last-page')return pages.length-1;
    const match=location.hash.match(/^#ch(\d+)-p(\d+)$/i);
    return match ? lookup(match[1],match[2]) : -1;
  }
  const positions=new Map();
  pages.forEach((item,index)=>item.entry.panels.forEach((frame,j)=>{
    // Newly exported chapters may still contain only a page-level Wanli reference.
    frame.sources??={wanli:[frame.source||item.entry.source,frame.extraSource].filter(Boolean),
      chongzhen:[],review:'candidate'};
    if(frame.id)positions.set(frame.id,{index,page:item.page,panel:j+1});
  }));
  // Before stable frame IDs, a link or favorite could contain only a page and panel.
  function legacyId(page,panel){
    return pages[page-1]?.entry.panels.find(f=>f.legacyPanel===Number(panel))?.id;
  }
  const imageUrl=path=>reader.dataset.imageBase+path.replace(/\.jpg$/,'.webp');
  const explicit=positions.get(params.get('frame')||legacyId(fragment()+1,params.get('panel')));
  const direct=explicit?.index??fragment();
  const saved=positions.get(memory.id||legacyId(memory.page,memory.panel));
  let at=direct>=0 ? direct : Math.max(0,saved?.index??lookup(memory.n,memory.page));
  const targetPanel=explicit?.panel??(direct>=0?Number(params.get('panel')):(saved?.panel??memory.panel));
  let returningToPanel=Number.isInteger(targetPanel)&&targetPanel>0&&targetPanel<=pages[at].entry.panels.length;
  // An animated native fragment jump can continue past the requested panel.
  if(returningToPanel)document.documentElement.style.scrollBehavior='auto';
  let currentPanel=returningToPanel?targetPanel:1;
  let selectedEdition = preference('parallel-mode');
  if (!['wanli','chongzhen'].includes(selectedEdition)) selectedEdition = 'wanli';
  let paged=preference('paged',String(memory.paged===true))==='true';
  function preference(name,fallback) {
    try {return localStorage.getItem('swanky.comic.'+name)??fallback;} catch {return fallback;}
  }
  function remember(name,value) {
    try {localStorage.setItem('swanky.comic.'+name,value);return true;} catch {return false;}
  }
  let large=preference('large',String(memory.large===true))==='true';
  const dark=byId('dark'),breaks=byId('breaks');
  dark.setAttribute('aria-pressed',String(document.documentElement.classList.contains('dark')));
  dark.onclick=()=>{
    const enabled=document.documentElement.classList.toggle('dark');
    dark.setAttribute('aria-pressed',String(enabled));
    remember('dark',enabled);
  };
  breaks.checked=preference('breaks','true')==='true';
  breaks.onchange=()=>{remember('breaks',breaks.checked);syncControls();};
  byId('stop-breaks').onclick=()=>{breaks.checked=false;breaks.onchange();};
  let previousChapter=null, scrollJob=0, quiet=false;
  const widthPicker=byId('reading-width');
  const savedWidth=preference('width');
  if(['compact','wide'].includes(savedWidth))widthPicker.value=savedWidth;
  byId('comic').dataset.width=widthPicker.value;
  function keepPosition(change){
    // Keep the same point in the visible panel under the reading line.
    const mark=window.comicReadingLine();
    const frame=sections[at].querySelectorAll('.frame')[currentPanel-1];
    const before=frame.getBoundingClientRect();
    change();
    if(before.top<mark&&before.bottom>0){
      const after=frame.getBoundingClientRect();
      const offset=(mark-before.top)*after.height/before.height;
      window.scrollBy({top:after.top+offset-mark,behavior:'instant'});
    }
  }
  widthPicker.onchange=()=>{
    keepPosition(()=>{byId('comic').dataset.width=widthPicker.value;});
    remember('width',widthPicker.value);
  };
  const text=(tag,cls,content)=>{
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    if(content) node.textContent=content;
    return node;
  };
  function record(link=false) {
    const {n,page}=pages[at];
    const entry=pages[at].entry;
    const frame=entry.panels[currentPanel-1];
    const edition=selectedEdition||(frame.sources.contextEdition==='wanli'?'chongzhen':'wanli');
    byId('header-source').href=sourceUrl(edition,frame.sources[edition][0],page,currentPanel,frame.id);
    const foot=sections[at].querySelector('.folio a');
    foot.href=byId('header-source').href;
    foot.textContent='第 '+currentPanel+' 格 · '+(edition==='wanli'?'詞話本':'崇禎本')+' ↗';
    try {localStorage.setItem(key,JSON.stringify({id:frame.id,n,page,panel:currentPanel,paged,large,updatedAt:Date.now()}));localStorage.setItem('swanky.comic.last-chapter',JSON.stringify({id:frame.id,n,page,panel:currentPanel}));} catch {}
    if(link||params.has('frame')||location.hash==='#last-page'||/^#ch\d+-p\d+$/i.test(location.hash)){
      const hash='#ch'+n+'-p'+page;
      try {
        const url=new URL(location.href);
        url.hash=hash;
        if(frame.id)url.searchParams.set('frame',frame.id);
        url.searchParams.set('panel',currentPanel);
        if(url.href!==location.href)history.replaceState(history.state,'',url.href);
      } catch {}
    }
    if(reader.dataset.currentFrame!==frame.id){
      reader.dataset.currentFrame=frame.id;
      document.dispatchEvent(new CustomEvent('comic:frame',{detail:{id:frame.id}}));
    }
  }
  // Selecting a frame is independent of scrolling it into view. Each caller
  // controls its own scroll container, including the shared text pane.
  function selectPanel(index,panel){
    const reveal=paged&&at!==index;
    at=index;currentPanel=panel;returningToPanel=true;
    if(reveal)display();else syncControls();
    record(true);
  }
  function sourceUrl(edition,anchor,page,panel,id) {
    const serial=anchor?.slice(2,5)??String(requestedChapter).padStart(3,'0');
    const base=reader.dataset.textBase+(edition==='chongzhen'?'chongzhen/':'')+serial+'/';
    if(!anchor)return base;
    const query=new URLSearchParams({comicPage:page,panel});
    if(id)query.set('frame',id);
    return base+'?'+query+'#'+anchor;
  }
  function sourceLink(item,j=0,edition='wanli',index=0) {
    const frame=item.entry.panels[j], anchor=frame.sources[edition][index];
    const title=edition==='wanli'?'詞話本':'崇禎本';
    const a=text('a','',title+' · 第 '+Number(anchor.slice(2,5))+' 回第 '+Number(anchor.slice(-4))+' 段 ↗');
    a.href=sourceUrl(edition,anchor,item.page,j+1,frame.id);
    return a;
  }
  const words=JSON.parse(byId('comic-words')?.textContent||'{}');
  // Match ambiguous phrases before their shorter glossary entries.
  const skipPhrases=['三更四點','管保人人','折挫渾家','倘秀才','二三更'];
  const wordPattern=new RegExp([...skipPhrases,...Object.keys(words).sort((a,b)=>b.length-a.length)].join('|'),'gu');
  function explainWords(block) {
    const line=block.textContent;
    let offset=0;
    for(const match of line.matchAll(wordPattern)) {
      const term=match[0];
      if(!words[term])continue;
      if(!offset)block.replaceChildren();
      const button=text('button','word-help',term);
      button.type='button';
      button.setAttribute('aria-haspopup','dialog');
      button.setAttribute('aria-label','看白話解釋，'+term);
      button.onclick=()=>{
        byId('word-title').textContent=term;
        byId('word-meaning').textContent=words[term];
        byId('word-help').showModal();
      };
      block.append(line.slice(offset,match.index),button);
      offset=match.index+term.length;
    }
    if(offset)block.append(line.slice(offset));
  }
  function caption(value) {
    const out=text('figcaption','script');
    for(const line of value.split(/\n+/).map(s=>s.trim()).filter(Boolean)) {
      const voice=line.match(/^([^：:「『]{1,8})[：:]\s*[「『](.+)[」』]$/);
      if(voice) {
        const row=text('p','speech');
        row.append(text('span','speaker',voice[1]),text('span','bubble',voice[2]));out.append(row);
      } else if (/^篤[。！!]?$/u.test(line)) out.append(text('span','sound',line));
      else out.append(text('p','narration',line));
    }
    out.querySelectorAll('.narration,.bubble').forEach(explainWords);
    return out;
  }
  const viewer=byId('viewer'),sharing=byId('sharing'),collection=byId('collection');
  document.querySelectorAll('dialog [data-close]').forEach(button=>{
    button.onclick=()=>button.closest('dialog').close();
  });
  const panelLabel=({n,page,panel})=>chapterName(n)+' · 第 '+page+' 頁 · 第 '+panel+' 格';
  function panelUrl({n,page,panel,id}) {
    return chapterUrl(n)+'?panel='+panel+(id?'&frame='+id:'')+'#ch'+n+'-p'+page;
  }
  function showShare(mark,line,src) {
    const label=panelLabel(mark);
    const title='《金瓶梅詞話漫畫》'+label;
    const url=new URL(panelUrl(mark),document.querySelector('link[rel="canonical"]').href).href;
    byId('share-image').src=src;
    byId('share-label').replaceChildren(...label.split(' · ').map(part=>text('span','',part)));
    byId('quote').textContent=line;
    const status=byId('share-status'),manual=byId('manual-copy');
    status.textContent='打開連結就能看到這一格。';
    manual.hidden=true;
    async function copy(value,message){
      try {
        await navigator.clipboard.writeText(value);
        status.textContent=message;
        manual.hidden=true;
      } catch {
        status.textContent='請選取下方內容，手動複製。';
        manual.hidden=false;manual.value=value;manual.focus();manual.select();
      }
    }
    byId('copy-link').onclick=()=>copy(url,'已複製這一格的連結。');
    byId('copy-quote').hidden=!line;
    byId('copy-quote').onclick=()=>copy([line,title,url].join('\n'),'已複製文字、出處和連結。');
    byId('native-share').hidden=typeof navigator.share!=='function';
    byId('native-share').onclick=async()=>{
      try {await navigator.share({title,text:title,url});}
      catch(error){if(error.name!=='AbortError')status.textContent='無法開啟分享選單，請改用複製連結。';}
    };
    readingTools?.prepareCard({mark,label,line,url,src});
    sharing.showModal();
  }
  function showImage(img,mark,line){
    const preview=byId('preview-image'),zoom=byId('zoom');
    preview.src=img.src;preview.alt=img.alt;
    byId('panel-label').textContent=panelLabel(mark);
    byId('original').href=img.src;
    byId('share-panel').onclick=()=>showShare(mark,line,img.src);
    const box=preview.parentElement;
    function setZoom(enabled){
      box.classList.toggle('zoomed',enabled);
      zoom.textContent=enabled?'看整張':'放大兩倍';
      box.scrollLeft=(box.scrollWidth-box.clientWidth)/2;
      box.scrollTop=(box.scrollHeight-box.clientHeight)/2;
    }
    zoom.onclick=preview.onclick=()=>setZoom(!box.classList.contains('zoomed'));
    viewer.showModal();setZoom(false);
  }

  // Keep only panel coordinates and the relative thumbnail path on this device.
  const stars=new Map();
  function savedPanels(){
    try {
      return JSON.parse(preference('favorites','[]')).filter(m=>available.includes(m?.n)
        &&Number.isSafeInteger(m.page)&&m.page>0&&Number.isSafeInteger(m.panel)&&m.panel>0
        &&/^ch\d+\/[\w.-]+$/.test(m.image)).map(m=>{
          if(m.n!==requestedChapter)return m;
          const id=m.id||legacyId(m.page,m.panel);
          const pos=positions.get(id);
          if(pos)return {...m,id,page:pos.page,panel:pos.panel,image:pages[pos.index].entry.panels[pos.panel-1].image};
          const old=pages[m.page-1]?.entry.panels[m.panel-1];
          return old?.image===m.image?{...m,id:old.id}:m;
        });
    } catch {return [];}
  }
  function refreshStars(){
    const saved=new Set(savedPanels().map(panelUrl));
    stars.forEach((button,url)=>{
      const on=saved.has(url);
      button.setAttribute('aria-pressed',String(on));
      button.textContent=on?'★ 已收藏':'☆ 收藏';
    });
  }
  function toggleStar(mark,feedback){
    const list=savedPanels(),url=panelUrl(mark);
    const index=list.findIndex(m=>panelUrl(m)===url);
    if(index<0)list.unshift(mark);else list.splice(index,1);
    if(!remember('favorites',JSON.stringify(list))){
      feedback.textContent='瀏覽器無法儲存收藏，請先複製連結。';return;
    }
    feedback.textContent='';
    refreshStars();
    if(collection.open)showCollection();
  }
  function showCollection(){
    const list=byId('saved-panels'),saved=savedPanels();
    list.replaceChildren();
    byId('collection-status').textContent=saved.length?'':'按畫格下方的「☆ 收藏」，就能在這裡找到它。';
    saved.forEach(mark=>{
      const li=document.createElement('li'),link=text('a','',panelLabel(mark));
      link.href=panelUrl(mark);
      if(mark.n===requestedChapter)link.onclick=e=>{
        if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
        const index=lookup(mark.n,mark.page);
        const frame=sections[index]?.querySelectorAll('.frame')[mark.panel-1];
        if(!frame)return;
        e.preventDefault();collection.close();
        selectPanel(index,mark.panel);
        frame.scrollIntoView({block:'center',behavior:'instant'});
        frame.querySelector('a').focus({preventScroll:true});
      };
      const thumb=document.createElement('img');
      thumb.alt='';thumb.loading='lazy';thumb.src=imageUrl(mark.image);
      link.prepend(thumb);
      const remove=text('button','','移除');
      remove.setAttribute('aria-label','移除'+panelLabel(mark));
      remove.onclick=()=>toggleStar(mark,byId('collection-status'));
      li.append(link,remove);list.append(li);
    });
    if(!collection.open)collection.showModal();
  }
  byId('favorites').onclick=showCollection;
  window.addEventListener('storage',e=>{
    if(!e.key||e.key==='swanky.comic.favorites'){
      refreshStars();if(collection.open)showCollection();
    }
  });
  window.addEventListener('pageshow',refreshStars);
  function renderSection(item,index) {
    const page=text('section','sheet'), folio=text('div','folio');
    const key='ch'+item.n+'-p'+item.page;
    page.id=key;page.dataset.count=item.entry.panels.length;
    if(item.entry.layout==='lead-two'&&item.entry.panels.length===3)page.dataset.layout='lead-two';
    page.setAttribute('aria-label',chapterName(item.n)+'第'+item.page+'頁');
    const folioText=chapterName(item.n)+'　'+item.page+'／'+data[item.n].pages.length+' 頁';
    const menu=text('button','to-menu',folioText+'　章目 ↑');
    menu.type='button';
    menu.setAttribute('aria-label',folioText+'，回章目切換頁面');
    menu.addEventListener('click',()=>{if(at!==index)currentPanel=1;at=index;syncControls();record();jumpToContents();});
    const alternate=item.entry.panels[0].sources.contextEdition==='wanli';
    const firstLink=sourceLink(item,0,alternate?'chongzhen':'wanli');
    firstLink.textContent=alternate?'第 1 格 · 崇禎本 ↗':'第 1 格 · 詞話本 ↗';
    folio.append(menu,firstLink);page.append(folio);
    const script=text('details','page-transcript'),list=text('ol');
    script.append(text('summary','','展開本頁文字稿'));
    item.entry.panels.forEach((panel,j)=>{
      const frame=text('figure','frame'),a=text('a','image'),img=document.createElement('img');
      frame.dataset.pairId=panel.id;
      if(panel.width<400){frame.dataset.scale='inset';frame.style.setProperty('--native-width',panel.width+'px');}
      else if(panel.role==='detail')frame.dataset.scale='detail';
      else if(panel.width>=1200&&panel.width>panel.height)frame.dataset.scale='wide';
      if(panel.dialogueSide)frame.dataset.speakerSide=panel.dialogueSide;
      a.href=imageUrl(panel.image);a.target='_blank';a.rel='noopener';
      a.setAttribute('aria-label','放大本頁第'+(j+1)+'格：'+panel.alt);
      img.src=a.href;img.alt=panel.alt||'';img.decoding='async';
      if(index!==at) img.loading='lazy';
      if(panel.width&&panel.height){img.width=panel.width;img.height=panel.height;img.style.setProperty('--ratio',panel.width+'/'+panel.height);}
      a.append(img);frame.append(a);
      const line=String(panel.text||'').trim();
      const mark={id:panel.id,n:item.n,page:item.page,panel:j+1,image:panel.image};
      const tools=text('div','panel-tools',''),share=text('button','','分享這格');
      const star=text('button','','☆ 收藏'),feedback=text('span','','');
      feedback.setAttribute('role','status');
      stars.set(panelUrl(mark),star);
      star.onclick=()=>toggleStar(mark,feedback);
      share.onclick=()=>showShare(mark,line,img.src);
      share.setAttribute('aria-haspopup','dialog');
      a.onclick=e=>{
        if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!viewer.showModal)return;
        e.preventDefault();showImage(img,mark,line);
      };
      const fullText=text('button','','全回原文');
      fullText.type='button';
      fullText.dataset.pairOpen='';
      fullText.setAttribute('aria-controls','book-pair');
      fullText.setAttribute('aria-expanded','false');
      fullText.hidden=true;
      tools.append(feedback,fullText,star,share);
      const description=caption(line);
      description.append(tools);frame.append(description);
      page.append(frame);
      if(panel.id==='jpm-027-0034'||panel.id==='jpm-027-0038'){
        const early=panel.id==='jpm-027-0034';
        const cut=text('figure','vine-cut'),link=text('a'),still=document.createElement('img');
        link.href=imageUrl('verse/vine-'+(early?'1':'2')+'.webp');
        link.target='_blank';link.rel='noopener';
        still.src=link.href;still.loading='lazy';still.width=1200;still.height=800;
        still.alt=early?'葡萄架下，金蓮與西門慶相視而笑。':'金蓮蹙眉抬眼，直視面前的人。';
        link.append(still);
        const caption=text('figcaption','',panel.insetCaption);
        cut.append(link,caption);page.append(cut);
      }
      const transcriptLine=text('li','',line||'（無字格）'+(panel.alt||''));
      for(const edition of ['wanli','chongzhen']) {
        panel.sources[edition].forEach((_,k)=>{
          const link=sourceLink(item,j,edition,k);
          if(edition==='wanli'&&k===1&&panel.extraLabel)link.textContent=panel.extraLabel+' ↗';
          if(panel.sources.review==='candidate')link.prepend('待核 · ');
          if(edition===(panel.sources.contextEdition||'chongzhen')&&panel.sources.relation)link.prepend('參讀 · ');
          transcriptLine.append(' ',link);
        });
      }
      list.append(transcriptLine);
    });
    script.append(list);page.append(script);
    return page;
  }
  pages.forEach((item,i)=>{
    if(item.page===1) {
      const heading=text('h2','chapterbreak',chapterTitle(item.n));
      heading.dataset.chapter=String(item.n);
      byId('comic').append(heading);
    }
    const section=renderSection(item,i);sections.push(section);byId('comic').append(section);
  });
  refreshStars();
  const readingTools=window.initComicTools({
    byId,preference,remember,jumpToContents,requestedChapter,
    resume:()=>{returningToPanel=false;},isPaged:()=>paged
  });
  document.addEventListener('pair:select',({detail})=>{
    const pos=positions.get(detail?.id);
    if(!pos||!['wanli','chongzhen'].includes(detail.edition))return;
    selectedEdition=detail.edition;
    if(at===pos.index&&currentPanel===pos.panel)record(true);
    else selectPanel(pos.index,pos.panel);
  });
  function syncControls() {
    const {n,page}=pages[at];
    if(previousChapter!==n) {
      byId('chapter').value=String(n);
      byId('page').replaceChildren();
      data[n].pages.forEach((_,i)=>byId('page').add(new Option('第 '+(i+1)+' 頁',String(i+1))));
      previousChapter=n;
    }
    byId('page').value=String(page);
    const next=pages[at+1],prev=pages[at-1];
    document.querySelectorAll('.position').forEach(node=>{node.textContent=chapterName(n)+' · '+page+'／'+data[n].pages.length;});
    document.querySelectorAll('[data-prev]').forEach(node=>{
      node.disabled=!prev&&!previous;node.textContent=!prev&&previous?'回上一回':'上一頁';
    });
    document.querySelectorAll('[data-next]').forEach(node=>{
      node.disabled=!next&&!following;node.textContent=!next&&following?'讀下一回':'下一頁';
    });
    byId('end').hidden=paged&&!!next;
    if(byId('recap'))byId('recap').hidden=byId('end').hidden;
    byId('pause-note').hidden=byId('end').hidden||!breaks.checked;
    byId('chapter-progress').max=pages.length;
    byId('chapter-progress').value=page;
    byId('chapter-progress').setAttribute('aria-valuetext','第 '+page+' 頁，共 '+pages.length+' 頁');
    document.querySelector('.chapter-end').hidden=paged&&!!next;
  }
  function display() {
    widthPicker.parentElement.hidden=paged;
    byId('comic').classList.toggle('paged',paged);byId('comic').classList.toggle('large',large);
    byId('large').setAttribute('aria-pressed',String(large));
    byId('scroll-mode').setAttribute('aria-pressed',String(!paged));
    byId('page-mode').setAttribute('aria-pressed',String(paged));
    sections.forEach((s,i)=>{s.hidden=paged&&i!==at;});
    document.querySelectorAll('.chapterbreak').forEach(h=>{h.hidden=paged&&Number(h.dataset.chapter)!==pages[at].n;});
    document.querySelectorAll('[data-pager]').forEach(node=>{node.hidden=!paged;});
    syncControls();
  }
  function scrollToCurrent() {
    quiet=true;
    if(scrollJob){cancelAnimationFrame(scrollJob);scrollJob=0;}
    // Inline scroll behavior keeps the saved bookmark fixed while a long chapter is being positioned.
    const anchor=sections[at];
    anchor.scrollIntoView({block:'start',behavior:'instant'});
    requestAnimationFrame(()=>{quiet=false;});
  }
  function go(target,align) {
    if(target<0){if(previous)location.href=chapterUrl(previous)+'#last-page';return;}
    if(target>=pages.length){if(following)location.href=chapterUrl(following);return;}
    returningToPanel=false;
    currentPanel=1;
    byId('backread').hidden=true;
    at=target;display();record(true);
    if(align) scrollToCurrent();
    byId('status').textContent=sections[at].getAttribute('aria-label');
  }
  byId('chapter').onchange=()=>{location.href=chapterUrl(Number(byId('chapter').value))+'#ch'+byId('chapter').value+'-p1';};
  byId('page').onchange=()=>go(lookup(pages[at].n,byId('page').value),true);
  function setPaged(on){
    remember('paged',on);
    if(paged===on)return;
    paged=on;
    returningToPanel=true;
    display();record();
    sections[at].querySelectorAll('.frame')[currentPanel-1].scrollIntoView({block:'start',behavior:'instant'});
    requestAnimationFrame(()=>{returningToPanel=false;});
  }
  byId('scroll-mode').onclick=()=>setPaged(false);
  byId('page-mode').onclick=()=>setPaged(true);
  byId('large').onclick=()=>{
    large=!large;remember('large',large);keepPosition(display);record();
  };
  document.querySelectorAll('[data-prev],[data-next]').forEach(button=>{
    button.onclick=()=>{
      go(at+(button.hasAttribute('data-prev')?-1:1),true);
      if(button.closest('#bottom')) byId('page').focus({preventScroll:true});
    };
  });
  function jumpToContents(){
    quiet=true;
    byId('options').open=true;
    if(scrollJob){cancelAnimationFrame(scrollJob);scrollJob=0;}
    byId('chapter').focus({preventScroll:true});
    byId('backread').hidden=false;
    byId('tools').scrollIntoView({block:'start',behavior:'instant'});
    requestAnimationFrame(()=>{quiet=false;});
  }
  byId('returntop').onclick=jumpToContents;
  byId('backread').onclick=()=>{
    byId('backread').hidden=true;
    if(paged)sections[at].scrollIntoView({block:'start',behavior:'instant'});else scrollToCurrent();
    sections[at].querySelector('.to-menu').focus({preventScroll:true});
  };
  const resumeTracking=e=>{if(!e.target.closest?.('#book-pair'))returningToPanel=false;};
  window.addEventListener('wheel',resumeTracking,{passive:true});
  window.addEventListener('touchmove',resumeTracking,{passive:true});
  window.addEventListener('pointerdown',e=>{if(e.clientX>=document.documentElement.clientWidth)resumeTracking(e);});
  window.addEventListener('keydown',e=>{if(!e.target.closest?.('.pair-body')&&['ArrowDown','ArrowUp','PageUp','PageDown','Home','End',' '].includes(e.key))returningToPanel=false;});
  window.addEventListener('scroll',()=>{
    if(quiet||returningToPanel||scrollJob)return;
    scrollJob=requestAnimationFrame(()=>{
      scrollJob=0;
      if(quiet||returningToPanel)return;
      const mark=window.comicReadingLine();
      let lo=paged?at:0,hi=paged?at:sections.length-1;
      while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(sections[mid].getBoundingClientRect().top<=mark)lo=mid;else hi=mid-1;}
      const tops=Array.from(sections[lo].querySelectorAll('.frame'),frame=>frame.getBoundingClientRect().top);
      let panel=1;
      for(let j=1;j<tops.length;j++){
        if(tops[j]<=mark&&tops[j]>tops[j-1]+1)panel=j+1;
      }
      // Scrolling selects a row. Keep its explicitly chosen panel on the right.
      if(lo===at&&Math.abs(tops[panel-1]-tops[currentPanel-1])<=1)panel=currentPanel;
      if(lo!==at||panel!==currentPanel){at=lo;currentPanel=panel;syncControls();record();}
    });
  },{passive:true});
  window.addEventListener('hashchange',()=>{
    const n=Number(location.hash.match(/^#ch(\d+)-p\d+$/i)?.[1]);
    const query=new URLSearchParams(location.search);
    if(n&&n!==requestedChapter){
      const same=query.get('frame')?.startsWith('jpm-'+String(n).padStart(3,'0')+'-');
      location.href=chapterUrl(n)+(same?location.search:'')+location.hash;
      return;
    }
    const index=fragment();
    if(index<0)return;
    const pos=positions.get(query.get('frame')||legacyId(index+1,query.get('panel')));
    if(pos?.index!==index)return go(index,true);
    selectPanel(index,pos.panel);
    sections[at].querySelectorAll('.frame')[currentPanel-1].scrollIntoView({block:'center',behavior:'instant'});
  });
  document.addEventListener('keydown',e=>{
    if(!paged||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('dialog,select,input,textarea,summary,.pair-body'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(at+(e.key==='ArrowLeft'?-1:1),true);}
  });
  byId('tools').hidden=false;display();record();
  if(at>0&&direct<0) byId('resume').textContent='接續上次閱讀';
  if(returningToPanel){
    const frame=sections[at].querySelectorAll('.frame')[currentPanel-1];
    // Let the browser finish navigating to the page fragment before centering its panel.
    const loaded=document.readyState==='complete' ? Promise.resolve() :
      new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
    Promise.all([loaded,document.fonts.ready,frame.querySelector('img').decode().catch(()=>{})]).then(()=>{
      requestAnimationFrame(()=>{
        document.documentElement.style.removeProperty('scroll-behavior');
        if(returningToPanel&&reader.dataset.currentFrame===frame.dataset.pairId)frame.scrollIntoView({block:'center',behavior:'instant'});
      });
    });
  }
  else if(at>0) requestAnimationFrame(scrollToCurrent);
  window.observeComicReading?.({
    chapter:requestedChapter, edition:'story', sections, sourcePath,
    returnPage:direct>=0?pages[direct].page:0, returnPanel:direct>=0?targetPanel:0
  });
})();
