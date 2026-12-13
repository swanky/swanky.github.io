'use strict';
// The reader owns the bookmark. All secondary views follow that same panel.
window.initComicTools = function ({
  byId, preference, remember, keepPosition, jumpToContents, sourceUrl, record, requestedChapter, resume, current
}) {
  const prefs=byId('preferences'), source=byId('parallel'), passages=byId('passages');
  const media=matchMedia('(prefers-color-scheme: dark)');
  const follow=byId('system-theme'), full=byId('fullscreen');
  const openDialog=()=>document.querySelector('dialog[open]');
  const instruction=byId('scroll-help');
  function followSystem(){
    if(preference('dark',null)!==null)return;
    document.documentElement.classList.toggle('dark',media.matches);
    byId('dark').setAttribute('aria-pressed',String(media.matches));
  }
  media.addEventListener?.('change',followSystem);
  follow.onclick=()=>{
    try {localStorage.removeItem('swanky.comic.dark');} catch {}
    followSystem();prefs.close();
  };
  full.hidden=!document.fullscreenEnabled;
  async function toggleFullscreen(){
    if(full.hidden)return;
    try {
      if(document.fullscreenElement)await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      prefs.close();
    } catch {byId('status').textContent='瀏覽器無法切換全螢幕。';}
  }
  full.onclick=toggleFullscreen;
  document.addEventListener('fullscreenchange',()=>{
    full.textContent=document.fullscreenElement?'離開全螢幕':'全螢幕';
  });
  const restore=byId('restore-bar');
  function focusMode(on){
    prefs.close();
    document.body.classList.toggle('quiet-reading',on);
    restore.hidden=!on;
  }
  byId('focus-mode').onclick=()=>focusMode(true);
  restore.onclick=()=>focusMode(false);
  byId('comic').addEventListener('click',event=>{
    if(!restore.hidden&&!event.target.closest('a,button,summary'))focusMode(false);
  });
  byId('open-options').onclick=()=>{prefs.close();jumpToContents();};

  const picker=byId('edition'), texts=new Map();
  const modes=['both','wanli','chongzhen'], copyResult=byId('copy-result');
  let active,revision=0,copyTimer;
  function chooseMode(mode){
    picker.dataset.mode=modes.includes(mode)?mode:'both';
    for(const button of picker.querySelectorAll('button')){
      button.setAttribute('aria-pressed',String(button.dataset.mode===picker.dataset.mode));
    }
  }
  chooseMode(preference('parallel-mode','both'));
  picker.onclick=event=>{
    const mode=event.target.closest('button')?.dataset.mode;
    if(!mode||picker.dataset.mode===mode)return;
    keepPosition(()=>chooseMode(mode));
    remember('parallel-mode',mode);
    active?.classList.remove('paired');
    active=null;
    record();
  };
  byId('copy-sources').onclick=async()=>{
    const panel=current(),id=revision;
    const {review,relation}=panel.sources;
    const lines=['《金瓶梅詞話漫畫》第 '+requestedChapter+' 回第 '+panel.page+' 頁第 '+panel.number+' 格'+(panel.id?'（'+panel.id+'）':'')];
    for(const key of ['wanli','chongzhen']){
      const name=key==='wanli'?'詞話本':'崇禎本';
      const tag=review==='candidate'?'（待核）':key===(panel.sources.contextEdition||'chongzhen')&&relation?'（參讀）':'';
      for(const anchor of panel.sources[key]){
        const url=sourceUrl(key,anchor,panel.page,panel.number,panel.id);
        const label=name+tag+'第 '+Number(anchor.slice(2,5))+' 回第 '+Number(anchor.slice(-4))+' 段';
        lines.push(label+' '+new URL(url,location.href).href);
      }
    }
    lines.push('段號依本站兩版整理本各自計算。漫畫對白經過改寫，引用時請核對原文。');
    const value=lines.join('\n');
    clearTimeout(copyTimer);
    passages.querySelector('.manual-copy')?.remove();
    try{
      await navigator.clipboard.writeText(value);
      if(id!==revision)return;
      copyResult.textContent='已複製格號、兩版段號與連結';
      copyTimer=setTimeout(()=>copyResult.textContent='',2600);
    }catch{
      if(id!==revision)return;
      copyResult.textContent='無法自動複製，請選取下方出處自行複製。';
      const field=element('p',value);
      field.className='manual-copy';
      passages.prepend(field);
      passages.scrollTop=0;
      const range=document.createRange();
      range.selectNodeContents(field);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
  };
  async function loadText(path){
    const response=await fetch(path);
    if(!response.ok)throw Error('chapter');
    const doc=new DOMParser().parseFromString(await response.text(),'text/html');
    const paragraphs=new Map(Array.from(doc.querySelectorAll('#chapter-body [id^="p-"]'),
      node=>[node.id,node.textContent.trim()]));
    if(!paragraphs.size)throw Error('paragraphs');
    const words=Array.from(doc.querySelectorAll('.jpm-words-item'),item=>[
      item.querySelector('dt').textContent,item.querySelector('dd').textContent
    ]);
    return {paragraphs,words};
  }
  function element(tag,value){
    const node=document.createElement(tag);
    node.textContent=value;
    return node;
  }
  async function fillColumn(column,edition,panel,id){
    const refs=panel.sources[edition];
    const title=edition==='wanli'?'詞話本':'崇禎本';
    const href=anchor=>sourceUrl(edition,anchor,panel.page,panel.number,panel.id);
    const relation=edition===(panel.sources.contextEdition||'chongzhen')&&panel.sources.relation;
    const label=title+(relation==='context'?' · 相關段落':relation==='abridged'?' · 略寫':'');
    column.setAttribute('aria-label',label);
    column.replaceChildren(element('h3',label),element('small',refs.length?'讀取原文中…':'出處待查'));
    if(!refs.length)return;
    try{
      const results=await Promise.all(refs.map(async anchor=>{
        const path=href(anchor).split('?')[0];
        if(!texts.has(path))texts.set(path,loadText(path).catch(error=>{
          texts.delete(path);
          throw error;
        }));
        const {paragraphs,words}=await texts.get(path);
        const text=paragraphs.get(anchor);
        if(!text)throw Error(anchor);
        return {anchor,text,words};
      }));
      if(id!==revision)return;
      column.lastChild.remove();
      const terms=new Map();
      for(const [i,{anchor,text,words}] of results.entries()){
        const link=element('a','第 '+Number(anchor.slice(2,5))+' 回第 '+Number(anchor.slice(-4))+' 段 ↗');
        link.href=href(anchor);
        link.setAttribute('aria-label',title+' '+link.textContent);
        if(i===1&&panel.extraLabel&&edition==='wanli')link.title=panel.extraLabel;
        const excerpt=element('p','');
        const quote=panel.sources.quotes?.[edition];
        const start=quote?text.indexOf(quote):-1;
        // Only curated quotations get a highlight. A unique, verbatim line of
        // dialogue can also position an excerpt without adding a highlight.
        const mobile=matchMedia('(max-width: 959px)').matches;
        const lead=panel.sources.lead?.[edition];
        const intro=lead?text.indexOf(lead):-1;
        const compact=picker.dataset.mode==='both'&&text.length>(mobile?88:165);
        let focus=start;
        if(compact&&focus<0){
          // 漫畫統一用「回」。僅定位時比對異體字，原文顯示及標句仍用底本。
          const comparable=text.replaceAll('囬','回');
          for(const [,line] of (panel.caption||'').matchAll(/「([^「」]{6,})」/gu)){
            const pos=comparable.indexOf(line);
            if(pos!==-1&&pos===comparable.lastIndexOf(line)){focus=pos;break;}
          }
        }
        const boundary=i=>i>0&&i<text.length&&text.charCodeAt(i)>=0xdc00&&text.charCodeAt(i)<=0xdfff?i-1:i;
        const before=mobile?18:52;
        let left=compact&&focus>before+6?boundary(focus-before):0;
        if(left){
          const stop=text.lastIndexOf('。',left-1);
          if(stop>=0&&left-stop<24)left=stop+1;
        }
        if(intro>=0&&intro<left&&intro+lead.length>=left)left=intro;
        const separate=compact&&intro>=0&&intro+lead.length<left;
        const right=compact?boundary(Math.min(text.length,Math.max(left+(mobile?58:140),start+(quote?.length||0)+(mobile?12:40)))):text.length;
        const endOfSentence=separate?text.indexOf('。',start+quote.length):-1;
        const limit=endOfSentence>=0?Math.min(right,endOfSentence+1):right;
        function render(full){
          const a=full?0:left,b=full?text.length:limit;
          const prefix=!full&&separate?(intro?'…':'')+lead+'…':a?'…':'';
          const suffix=b<text.length?'…':'';
          if(!full&&separate&&mobile){
            excerpt.replaceChildren(prefix,element('mark',quote),start+quote.length<text.length?'…':'');
          }else if(start<0)excerpt.textContent=prefix+text.slice(a,b)+suffix;
          else excerpt.replaceChildren(prefix+text.slice(a,start),element('mark',quote),text.slice(start+quote.length,b)+suffix);
        }
        render(!compact);
        column.append(link,excerpt);
        if(left||limit<text.length){
          const expand=element('button','展開全段');
          expand.setAttribute('aria-expanded','false');
          expand.onclick=()=>{
            const full=expand.getAttribute('aria-expanded')==='false';
            render(full);
            expand.setAttribute('aria-expanded',String(full));
            expand.textContent=full?'只看節錄':'展開全段';
            if(!full)link.scrollIntoView({block:'nearest'});
          };
          column.append(expand);
        }
        for(const [term,meaning] of words)if(text.includes(term))terms.set(term,meaning);
      }
      if(terms.size){
        const glossary=element('details',''),list=element('dl','');
        for(const [term,meaning] of terms)list.append(element('dt',term),element('dd',meaning));
        glossary.append(element('summary','字詞解釋（'+terms.size+'）'),list);
        column.append(glossary);
      }
    }catch{
      if(id!==revision)return;
      column.lastChild.remove();
      const retry=element('button','重新讀取'+title);
      retry.onclick=()=>fillColumn(column,edition,panel,id);
      column.append(element('small','暫時無法讀取。'),retry);
    }
  }
  function sync(){
    if(source.hidden)return;
    const panel=current();
    if(active===panel.frame)return;
    active?.classList.remove('paired');
    active=panel.frame;
    active.classList.add('paired');
    const id=++revision,mode=picker.dataset.mode;
    byId('passage-label').textContent='第 '+panel.page+' 頁 · 第 '+panel.number+' 格';
    copyResult.textContent='';
    const grid=element('div','');
    grid.className='parallel-texts';
    passages.replaceChildren(grid);
    passages.scrollTop=0;
    for(const edition of mode==='both'?['wanli','chongzhen']:[mode]){
      const column=element('section','');
      column.dataset.edition=edition;
      grid.append(column);
      fillColumn(column,edition,panel,id);
    }
    const {note,review}=panel.sources;
    if(review==='candidate')passages.prepend(element('small','待核 · 依文字比對列出，請參看前後文。'));
    if(note)passages.append(element('small','編者按｜'+note));
    const reading=Array.from(document.querySelectorAll('[data-reading-frame]')).find(a=>a.dataset.readingFrame===panel.id);
    if(reading){
      const link=element('a',reading.textContent);
      link.href=reading.href;
      passages.append(link);
    }
  }
  function showParallel(on){
    source.hidden=!on;
    document.body.classList.toggle('comparing',on);
    const toggle=byId('parallel-toggle');
    toggle.setAttribute('aria-controls',source.id);
    toggle.setAttribute('aria-expanded',String(on));
    toggle.textContent=on?'收起原文':'對照原文';
  }
  // Restore layout before the reader positions its deep link or saved frame.
  // The first record() fills the selected edition from this frame's sources.
  showParallel(preference('parallel-open','false')==='true');
  function setParallel(on,fromCaption=false){
    prefs.close();
    if(on===source.hidden)keepPosition(()=>showParallel(on));
    remember('parallel-open',on);
    if(on){
      sync();
      const {frame}=current(),rect=frame.getBoundingClientRect();
      const small=matchMedia('(max-width: 959px)').matches;
      if(fromCaption&&small){
        // Align the selected caption even while a long paragraph is loading.
        const caption=frame.querySelector('figcaption').getBoundingClientRect();
        const offset=Math.min(caption.top-62,caption.bottom-(source.getBoundingClientRect().top-8));
        window.scrollBy({top:offset,behavior:'instant'});
      }else if(rect.top>(small?source.getBoundingClientRect().top:innerHeight)-70||rect.bottom<100){
        frame.scrollIntoView({block:'start',behavior:'instant'});
      }
    }else{
      revision++;active?.classList.remove('paired');active=null;
    }
  }
  byId('parallel-toggle').onclick=()=>setParallel(source.hidden);
  byId('close-source').onclick=()=>setParallel(false);

  const speed=byId('speed'),start=byId('auto-scroll'),pause=byId('pause-scroll');
  const next=byId('auto-next'),countdown=byId('countdown'),end=byId('end');
  const successor=document.querySelector('.chapter-end [rel="next"]');
  let animation=0,elapsed=0,carry=0,timer=0,atEnd=false;
  if(['20','42','76'].includes(preference('speed')))speed.value=preference('speed');
  speed.onchange=()=>remember('speed',speed.value);
  next.checked=preference('next')==='true';
  next.closest('label').hidden=!successor;
  function stop(){
    cancelAnimationFrame(animation);animation=0;pause.hidden=true;
  }
  function tick(time){
    if(openDialog()||document.hidden||atEnd||byId('comic').classList.contains('paged'))return stop();
    carry+=Math.min(80,time-elapsed)*Number(speed.value)/1000;
    elapsed=time;
    const amount=Math.floor(carry);
    if(amount){
      carry-=amount;
      window.scrollBy({top:amount,behavior:'instant'});
      if(scrollY+innerHeight>=document.documentElement.scrollHeight-1)return stop();
    }
    animation=requestAnimationFrame(tick);
  }
  function toggleScroll(){
    if(animation)return stop();
    if(current().paged||atEnd)return;
    prefs.close();resume();carry=0;elapsed=performance.now();
    pause.hidden=false;animation=requestAnimationFrame(tick);
  }
  pause.onclick=stop;
  start.onclick=toggleScroll;
  function cancelNext(){
    clearInterval(timer);timer=0;countdown.hidden=true;
  }
  function startNext(){
    if(!successor||!next.checked||openDialog()||document.hidden||byId('recap')?.open)return;
    countdown.hidden=false;
    let seconds=10;
    const counter=countdown.querySelector('span');
    const update=()=>{counter.textContent=seconds+' 秒後讀下一回';};
    update();
    timer=setInterval(()=>{
      if(!atEnd||openDialog()||document.hidden)return cancelNext();
      if(--seconds>0)return update();
      cancelNext();location.assign(successor.href);
    },1000);
  }
  next.onchange=()=>{remember('next',next.checked);cancelNext();};
  countdown.querySelector('button').onclick=cancelNext;
  byId('recap')?.addEventListener('toggle',cancelNext);
  new IntersectionObserver(([entry])=>{
    atEnd=entry.isIntersecting;
    cancelNext();
    if(atEnd){
      remember('finished.'+requestedChapter,true);
      stop();startNext();
    }
  }).observe(end);
  byId('more').onclick=()=>{
    const {paged}=current();
    start.disabled=paged||atEnd;
    speed.disabled=paged;
    instruction.textContent=paged?'切回直滑條漫，就能自動捲動。':atEnd?'已到回末。':'點一下或滑動畫面就會暫停。';
    follow.setAttribute('aria-pressed',String(preference('dark',null)===null));
    prefs.showModal();
  };
  for(const type of ['pointerdown','wheel','touchmove','pagehide','blur']){
    window.addEventListener(type,()=>{stop();cancelNext();},{passive:true});
  }
  document.addEventListener('visibilitychange',()=>{stop();cancelNext();});
  document.addEventListener('keydown',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.isComposing||event.repeat)return;
    const key=event.key.toLowerCase();
    if(key!=='a')stop();
    cancelNext();
    if(openDialog()||event.target.closest('select,textarea,input,[contenteditable]'))return;
    if(key==='h')focusMode(restore.hidden);
    if(key==='f')toggleFullscreen();
    if(key==='a')toggleScroll();
    if(key==='o')setParallel(source.hidden);
    if(key==='escape'){
      if(!restore.hidden)focusMode(false);
      if(!source.hidden)setParallel(false);
    }
  });
  return {sync,openParallel:()=>setParallel(true,true),prepareCard:setupComicCard(byId)};
};

// Render only on request. No reader data or text is sent to a QR service.
function setupComicCard(byId){
  const maker=byId('card-maker'),canvas=byId('card'),status=byId('card-status');
  const save=byId('save-card'),send=byId('send-card'),words=byId('card-words');
  const size=byId('card-size');
  let selected,version=0,objectURL;
  function clear(){
    version++;
    if(objectURL)URL.revokeObjectURL(objectURL);
    objectURL=null;
    canvas.hidden=save.hidden=send.hidden=true;
    save.removeAttribute('href');send.onclick=null;
    status.textContent='';
  }
  async function draw(){
    clear();
    if(!maker.open)return;
    const ticket=version;
    const {src,url,line,label,mark}=selected;
    status.textContent='正在排版…';
    try {
      const image=new Image();
      image.crossOrigin='anonymous';image.src=src;
      const [{default:qrcode}]=await Promise.all([
        import('../vendor/qrcode-generator/2.0.4/qrcode.mjs'),
        image.decode(),document.fonts.load('600 40px "Comic TC Serif"'),
        document.fonts.load('500 28px "Comic TC Sans"')
      ]);
      if(ticket!==version)return;
      const qr=qrcode(0,'M');
      qr.addData(url);qr.make();
      const height=Number(size.value);
      canvas.width=1080;canvas.height=height;
      const ctx=canvas.getContext('2d');
      const ink='#28241e',paper='#f5f0e6',red='#862f26';
      const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
      const type=(s,x,y,font,color=ink)=>{
        ctx.font=font;ctx.fillStyle=color;ctx.fillText(s,x,y);
      };
      rect(0,0,1080,height,paper);
      const tall=height>1080,top=tall?200:46,bottom=height-(tall?205:46);
      rect(54,top,8,46,red);
      type('金瓶梅詞話漫畫',82,top+38,'700 43px "Comic TC Serif"',red);
      ctx.textAlign='right';
      type(label,1026,top+35,'500 28px "Comic TC Sans"');
      ctx.textAlign='left';
      const text=words.checked?line:'';
      const fontSize=tall?43:text.length>75?29:text.length>38?34:40;
      const font='600 '+fontSize+'px "Comic TC Serif"';
      ctx.font=font;
      const lines=[];
      for(const part of text.split('\n')){
        let row='';
        for(const char of part){
          if(row&&ctx.measureText(row+char).width>710){
            if('，。！？、：；」』）'.includes(char)){row+=char;lines.push(row);row='';continue;}
            lines.push(row);row='';
          }
          row+=char;
        }
        if(row)lines.push(row);
      }
      const leading=Math.round(fontSize*1.42);
      const footer=bottom-Math.max(190,leading*lines.length+54);
      const y=top+76,h=footer-y-32;
      const scale=Math.min(972/image.naturalWidth,h/image.naturalHeight);
      const w=image.naturalWidth*scale,imgH=image.naturalHeight*scale;
      // Preserve the full composition, including the sides of panoramic panels.
      rect(54,y,972,h,ink);
      ctx.drawImage(image,(1080-w)/2,y+(h-imgH)/2,w,imgH);
      lines.forEach((s,i)=>type(s,54,footer+fontSize+i*leading,font));
      type('史旺基工作室　·　掃碼讀這一格',54,bottom-10,'500 26px "Comic TC Sans"',red);
      const count=qr.getModuleCount(),unit=Math.floor(202/(count+8)),side=unit*(count+8);
      rect(1026-side,bottom-side,side,side,'#fff');
      for(let r=0;r<count;r++)for(let c=0;c<count;c++){
        if(qr.isDark(r,c))rect(1026-side+(4+c)*unit,bottom-side+(4+r)*unit,unit,unit,'#000');
      }
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.95));
      if(ticket!==version)return;
      if(!blob)throw Error('encode');
      const name='jinpingmei-'+mark.n+'-'+mark.page+'-'+mark.panel+'-'+height+'.jpg';
      objectURL=URL.createObjectURL(blob);
      save.href=objectURL;save.download=name;
      save.hidden=canvas.hidden=false;
      status.textContent='掃描右下角，就能從這一格開始讀。';
      maker.scrollIntoView({block:'nearest',behavior:'instant'});
      if(navigator.canShare&&navigator.share&&window.File){
        const files=[new File([blob],name,{type:blob.type})];
        if(navigator.canShare({files})){
          send.hidden=false;
          send.onclick=async()=>{
            try {await navigator.share({files});}
            catch(error){if(error.name!=='AbortError')status.textContent='請先下載圖片，再分享給朋友。';}
          };
        }
      }
    } catch {
      if(ticket===version)status.textContent='圖片暫時無法製作，請重試或先複製連結。';
    }
  }
  maker.ontoggle=draw;size.onchange=draw;words.onchange=draw;
  byId('sharing').addEventListener('close',()=>{maker.open=false;clear();});
  return panel=>{
    clear();selected=panel;
    words.checked=Boolean(panel.line);words.disabled=!panel.line;
    maker.open=false;
  };
}
