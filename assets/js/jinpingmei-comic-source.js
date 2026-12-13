(() => {
  'use strict';
  const entry = document.getElementById('comic-entry');
  const chapter = Number(entry.dataset.chapter);
  const edition = entry.dataset.edition || 'wanli';
  const params = new URLSearchParams(location.search);
  const origin = params.get('frame');
  const hashId = location.hash.slice(1);
  const jumpBack = document.getElementById('return-origin');
  const targets = new Map();
  for (const [n,book] of Object.entries(window.comicChapters || {})) {
    book.pages.forEach((page,i) => page.panels.forEach((frame,j) => {
      const oldPanel = Number(params.get('panel'));
      const oldIndex = page.panels.findIndex(item=>item.legacyPanel === oldPanel);
      const fromHere = origin ? origin === frame.id :
        Number(n) === chapter && Number(params.get('comicPage')) === i+1 &&
        j === (oldIndex < 0 ? oldPanel-1 : oldIndex);
      const sources=frame.sources || {wanli:[frame.source||page.source,frame.extraSource].filter(Boolean),
        chongzhen:[],review:'candidate'};
      for (const id of sources[edition]) {
        if (Number(id.slice(2,5)) !== chapter) continue;
        const item = {n:Number(n),page:i+1,panel:j+1,frame,sources,exact:fromHere && hashId===id};
        if (!targets.has(id)) targets.set(id,[]);
        targets.get(id).push(item);
      }
    }));
  }
  function setLink(link,item) {
    const url = new URL('../'+String(item.n).padStart(3,'0')+'/',entry.href);
    url.searchParams.set('panel',item.panel);
    // Preserve the old page-based URL for legacy requests.
    if (item.frame.id && (origin || !params.has('comicPage') || item.frame.legacyPanel || item.frame.image?.includes('/insert-'))) url.searchParams.set('frame',item.frame.id);
    url.hash = 'ch'+item.n+'-p'+item.page;
    link.href = url.href;
    const chapterLabel = item.n === chapter ? '' : '第 '+item.n+' 回';
    const label = chapterLabel+'第 '+item.page+' 頁第 '+item.panel+' 格漫畫';
    link.textContent = item.exact ? '回到'+label :
      (item.sources.review==='candidate' ? '待核 · ' :
        edition===(item.sources.contextEdition||'chongzhen')&&item.sources.relation ? '參讀 · ' : '')+'讀'+label;
    if (link!==jumpBack) link.className = 'jpm-comic-paragraph';
  }
  for (const [id,items] of targets) {
    const paragraph = document.getElementById(id);
    if (!paragraph) continue;
    // Keep direct matches ahead of parallel passages from another edition.
    const related = ({sources}) => Boolean(sources.relation && (sources.contextEdition || 'chongzhen') === edition);
    items.sort((a,b) => Number(related(a)) - Number(related(b)));
    const exact = items.find(item=>item.exact);
    if (exact) {
      setLink(jumpBack,exact);
      jumpBack.hidden=false;
    }
    if (!entry.dataset.edition) {
      const link=document.createElement('a');
      setLink(link,exact || items[0]);
      paragraph.after(link);
      continue;
    }
    const group=document.createElement('details');
    group.className='jpm-scene-list';
    const summary=document.createElement('summary');
    summary.title=exact?'回到原畫格或查看同段漫畫':'查看這段的漫畫（'+items.length+' 格）';
    summary.setAttribute('aria-label',summary.title);
    const links=document.createElement('div');
    for(const item of exact?[exact,...items.filter(other=>other!==exact)]:items){
      const link=document.createElement('a');
      setLink(link,item);
      links.append(link);
    }
    group.append(summary,links);
    // Keep prose and its stable text anchors free of interface labels.
    paragraph.after(group);
  }
  const toggle=document.getElementById('show-scenes');
  if(!toggle||!targets.size)return;
  const body=document.getElementById('chapter-body');
  const key='swanky.comic.text-scenes';
  function show(on){
    body.classList.toggle('jpm-with-scenes',on);
    toggle.setAttribute('aria-pressed',String(on));
    toggle.textContent=on?'隱藏漫畫圖示':'顯示漫畫圖示';
  }
  let enabled=true;
  try{enabled=localStorage.getItem(key)!=='false';}catch{}
  body.addEventListener('toggle',event=>{
    if(!event.target.matches('.jpm-scene-list[open]'))return;
    for(const other of body.querySelectorAll('.jpm-scene-list[open]'))if(other!==event.target)other.open=false;
  },true);
  document.addEventListener('keydown',event=>{
    if(event.key!=='Escape')return;
    const group=body.querySelector('.jpm-scene-list[open]');
    if(group){group.open=false;group.querySelector('summary').focus({preventScroll:true});}
  });
  toggle.hidden=false;
  show(enabled);
  toggle.onclick=()=>{
    enabled=!enabled;
    show(enabled);
    try{localStorage.setItem(key,String(enabled));}catch{}
  };
})();
