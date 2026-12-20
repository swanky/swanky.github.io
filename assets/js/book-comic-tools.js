'use strict';
// Keep the reading line within the visible comic even above a tall mobile pane.
window.comicReadingLine = function () {
  const pair = document.getElementById('book-pair');
  const bottom = innerWidth < 960 && pair && !pair.hidden ? pair.getBoundingClientRect().top : innerHeight;
  return Math.min(300, Math.max(58, bottom * .38));
};
window.initComicTools = function ({
  byId, preference, remember, jumpToContents, requestedChapter, resume, isPaged, turn
}) {
  // Keep repeated taps on the top button in place. From the bottom, bring
  // the new page and its controls into view without opening the settings.
  document.querySelectorAll('[data-pager] button').forEach(button=>{
    const previous=button.hasAttribute('data-prev');
    const fromBottom=!!button.closest('#bottom');
    button.onclick=()=>{
      turn(previous?-1:1,fromBottom);
      if(!fromBottom)return;
      const top=byId('turn-top');
      const target=top.querySelector(previous?'[data-prev]':'[data-next]');
      (target.disabled?top.querySelector('button:enabled'):target)?.focus({preventScroll:true});
    };
  });
  const prefs=byId('preferences');
  const media=matchMedia('(prefers-color-scheme: dark)');
  const follow=byId('system-theme'), full=byId('fullscreen');
  const openDialog=()=>document.querySelector('dialog[open]');
  const pairOpen=()=>byId('book-pair')?.hidden===false;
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
    (on ? restore : byId('more')).focus({preventScroll:true});
  }
  byId('focus-mode').onclick=()=>focusMode(true);
  restore.onclick=()=>focusMode(false);
  byId('comic').addEventListener('click',event=>{
    if(!restore.hidden&&!event.target.closest('a,button,summary'))focusMode(false);
  });
  byId('open-options').onclick=()=>{prefs.close();jumpToContents();};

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
    if(pairOpen()||openDialog()||document.hidden||atEnd||isPaged())return stop();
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
    if(pairOpen()||isPaged()||atEnd)return;
    prefs.close();resume();carry=0;elapsed=performance.now();
    pause.hidden=false;animation=requestAnimationFrame(tick);
  }
  pause.onclick=stop;
  start.onclick=toggleScroll;
  function cancelNext(){
    clearInterval(timer);timer=0;countdown.hidden=true;
  }
  function startNext(){
    if(!successor||!next.checked||pairOpen()||openDialog()||document.hidden||byId('recap')?.open)return;
    countdown.hidden=false;
    let seconds=10;
    const counter=countdown.querySelector('span');
    const update=()=>{counter.textContent=seconds+' 秒後讀下一回';};
    update();
    timer=setInterval(()=>{
      if(!atEnd||pairOpen()||openDialog()||document.hidden)return cancelNext();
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
    const paged=isPaged(),paired=pairOpen();
    start.disabled=paired||paged||atEnd;
    speed.disabled=paired||paged;
    next.disabled=paired;
    instruction.textContent=paired?'原文欄開啟時，暫停自動捲動和接讀下一回。':
      paged?'切回直滑條漫，就能自動捲動。':atEnd?'已到回末。':'點一下或滑動畫面就會暫停。';
    follow.setAttribute('aria-pressed',String(preference('dark',null)===null));
    prefs.showModal();
  };
  function pauseReading(){stop();cancelNext();}
  for(const type of ['pointerdown','wheel','touchmove','pagehide','blur']){
    window.addEventListener(type,pauseReading,{passive:true});
  }
  document.addEventListener('visibilitychange',pauseReading);
  document.addEventListener('pair:open',pauseReading);
  document.addEventListener('keydown',event=>{
    if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.isComposing||event.repeat)return;
    const key=event.key.toLowerCase();
    if(key!=='a')stop();
    cancelNext();
    if(openDialog()||event.target.closest('select,textarea,input,[contenteditable],.pair-body'))return;
    if(key==='h')focusMode(restore.hidden);
    if(key==='f')toggleFullscreen();
    if(key==='a')toggleScroll();
    if(key==='escape'&&!restore.hidden&&!pairOpen())focusMode(false);
  });
  return {prepareCard:byId('card-maker') ? window.setupComicCard(byId) : null};
};
