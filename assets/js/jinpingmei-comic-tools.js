'use strict';
// The reader owns the bookmark. All secondary views follow that same panel.
window.initComicTools = function ({
  byId, preference, remember, keepPosition, jumpToContents, sourcePath, requestedChapter, resume, current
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

  // Read the edition already published on this site. Copy only text, never source markup.
  let sourceRequest,active,revision=0;
  async function loadText(){
    const response=await fetch(sourcePath);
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
    const node=document.createElement(tag);node.textContent=value;return node;
  }
  async function sync(){
    if(source.hidden)return;
    const panel=current();
    if(active===panel.frame)return;
    active?.classList.remove('paired');
    active=panel.frame;
    active.classList.add('paired');
    const id=++revision;
    byId('passage-label').textContent='第 '+panel.page+' 頁 · 第 '+panel.number+' 格原文';
    if(!sourceRequest)passages.textContent='正在讀取原文…';
    try {
      sourceRequest??=loadText();
      const {paragraphs,words}=await sourceRequest;
      if(id!==revision)return;
      passages.replaceChildren();
      const ids=[panel.source,panel.extra].filter(Boolean);
      for(const anchor of ids){
        const text=paragraphs.get(anchor);
        const excerpt=element('p',text||'這一段暫時無法顯示。');
        const link=element('a',anchor===panel.source?'讀前後文':panel.extraLabel||'讀另一段原文');
        link.href=sourcePath+'?comicPage='+panel.page+'&panel='+panel.number+'#'+anchor;
        passages.append(excerpt,link);
      }
      const glossary=element('dl','');
      for(const [term,meaning] of words){
        if(ids.some(anchor=>paragraphs.get(anchor)?.includes(term))){
          glossary.append(element('dt',term),element('dd',meaning));
        }
      }
      if(glossary.childElementCount)passages.append(glossary);
      passages.scrollTop=0;
    } catch {
      if(id!==revision)return;
      sourceRequest=null;active?.classList.remove('paired');active=null;
      const retry=element('button','重新讀取');
      retry.onclick=sync;
      passages.replaceChildren('暫時無法讀取。',retry);
    }
  }
  function setParallel(on,fromCaption=false){
    prefs.close();
    if(on===source.hidden){
      keepPosition(()=>{
        source.hidden=!on;
        document.body.classList.toggle('comparing',on);
      });
    }
    if(on){
      sync();
      const {frame}=current(),rect=frame.getBoundingClientRect();
      const small=matchMedia('(max-width: 959px)').matches;
      if(fromCaption&&small){
        // Align the selected caption even while a long paragraph is loading.
        const caption=frame.querySelector('figcaption').getBoundingClientRect();
        const offset=Math.min(caption.top-62,caption.bottom-(innerHeight*.58-8));
        window.scrollBy({top:offset,behavior:'instant'});
      }else if(rect.top>innerHeight*(small ? .58 : 1)-70||rect.bottom<100){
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
    byId('parallel-toggle').textContent=source.hidden?'對照原文':'收起原文';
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
