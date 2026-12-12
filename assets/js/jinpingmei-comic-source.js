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
        edition==='chongzhen'&&item.sources.relation ? '參讀 · ' : '')+'讀'+label;
    if (link!==jumpBack) link.className = 'jpm-comic-paragraph';
  }
  for (const [id,items] of targets) {
    const paragraph = document.getElementById(id);
    if (!paragraph) continue;
    const exact = items.find(item=>item.exact);
    if (exact) {
      setLink(jumpBack,exact);
      jumpBack.hidden=false;
    }
    const link = document.createElement('a');
    setLink(link,exact || items[0]);
    if (items.length===1 || !entry.dataset.edition) {
      paragraph.after(link);
      continue;
    }
    const more = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent='同段另有 '+(items.length-1)+' 格漫畫';
    more.append(summary);
    for (const item of items) {
      if (item===(exact || items[0])) continue;
      const other=document.createElement('a');
      setLink(other,item);
      more.append(other,document.createElement('br'));
    }
    paragraph.after(link,more);
  }
})();
