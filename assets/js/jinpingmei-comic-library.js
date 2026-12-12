import {buildPanels, findPanel, cast, highlights, inStory, place, readBackup, search, seen} from './jinpingmei-comic-shelf.js?v=4';

(() => {
  'use strict';
  const rowFor = n => Number.isInteger(n) && document.querySelector('#chapters li[data-chapter="' + n + '"]');
  function openLegacyBookmark() {
    const params = new URLSearchParams(location.search);
    const oldHash = location.hash.match(/^#ch(\d+)-p(\d+)$/i);
    const requested = Number(params.get('chapter')) || Number(oldHash?.[1]);
    const row = rowFor(requested);
    if (!row) return false;
    const target = new URL(row.querySelector('.open-chapter').href);
    const page = Number(oldHash?.[1]) === requested ? Number(oldHash[2]) : 1;
    params.delete('chapter');
    target.search = params;
    target.hash = 'ch' + requested + '-p' + (page >= 1 && page <= Number(row.dataset.pages) ? page : 1);
    location.replace(target);
    return true;
  }
  if (openLegacyBookmark()) return;
  window.addEventListener('hashchange', openLegacyBookmark);
  const el = id => document.getElementById(id);
  const make = (tag,content='') => {
    const node = document.createElement(tag);
    node.textContent = content;
    return node;
  };
  const resources = document.querySelector('.library').dataset;
  const rows = [...el('chapters').children];
  const label = n => rowFor(n).querySelector('.ordinal').textContent;
  const prefix = 'swanky.comic.';
  function read(key, fallback=null) {
    try {return JSON.parse(localStorage.getItem(prefix+key)) ?? fallback;} catch {return fallback;}
  }
  const write = (key,value) => localStorage.setItem(prefix+key,JSON.stringify(value));
  function validMark(mark) {
    const row = rowFor(mark?.n);
    return row && Number.isInteger(mark.page) && mark.page >= 1 && mark.page <= Number(row.dataset.pages)
      && Number.isInteger(mark.panel ?? 1) && (mark.panel ?? 1) > 0;
  }
  function panelLink(mark) {
    const row = rowFor(mark.n);
    const target = new URL(row.querySelector('.open-chapter').href);
    target.searchParams.set('panel', mark.panel || 1);
    if (mark.id) target.searchParams.set('frame',mark.id);
    target.hash = 'ch' + mark.n + '-p' + mark.page;
    return target;
  }
  function readShelf() {
    const bookmarks = new Map(), finished = new Set();
    for (const row of rows) {
      const n = Number(row.dataset.chapter), mark = read('chapter.v2.'+n);
      if (mark?.n === n && validMark(mark)) bookmarks.set(n,mark);
      if (read('finished.'+n) === true) finished.add(n);
    }
    let latest = read('last-chapter');
    if (!latest) {
      try {latest = JSON.parse(localStorage.getItem('swanky.jinpingmei.comic-reader.early-chapters.v1'));} catch {}
    }
    if (!validMark(latest)) latest = null;
    if (latest && !bookmarks.has(latest.n)) bookmarks.set(latest.n,latest);
    const favorites = read('favorites',[]);
    return {latest,bookmarks,finished,favorites:Array.isArray(favorites) ? favorites.filter(validMark) : []};
  }

  const safe = el('hide-spoilers'), note = el('shelf-note'), list = el('panel-list');
  const nav = [...el('shelf-nav').children], filter = el('reading-filter'), jump = el('jump-chapter');
  const character = el('character'), keywords = el('keywords'), field = el('search-field');
  let library, view='chapters', pick='', results=[], shown=0, generation=0, panelsTask;
  safe.checked = read('hide-spoilers') === true;
  const scenes=[...document.querySelectorAll('.scene')];
  const captions=[...document.querySelectorAll('.scene-controls a')];
  let sceneIndex=0;
  function turn(step){
    sceneIndex=(sceneIndex+step+scenes.length)%scenes.length;
    scenes.forEach((img,i)=>{img.hidden=captions[i].hidden=i!==sceneIndex;});
  }
  el('prev-scene').onclick=()=>turn(-1);
  el('next-scene').onclick=()=>turn(1);
  document.querySelector('.scene-controls').hidden=false;
  function layout(compact){
    el('chapters').classList.toggle('compact',compact);
    el('gallery-view').setAttribute('aria-pressed',String(!compact));
    el('compact-view').setAttribute('aria-pressed',String(compact));
  }
  for(const name of ['gallery','compact']){
    el(name+'-view').onclick=()=>{
      layout(name==='compact');
      try{write('layout',name);}catch{}
    };
  }
  layout(read('layout')==='compact');
  function menu() {
    const {latest,bookmarks,finished} = library, resume = el('continue-reading');
    el('reading-stats').textContent = '讀完 '+finished.size+'／'+rows.length+' 回（'+
      Math.round(finished.size/rows.length*100)+'%）';
    document.documentElement.classList.toggle('private-shelf',safe.checked);
    el('start-reading').hidden=Boolean(latest);
    resume.hidden = !latest;
    if (latest) {
      resume.href = panelLink(latest);
      resume.textContent = '接著讀'+label(latest.n)+' · 第 '+latest.page+' 頁';
    }
    el('safe-hint').hidden = !safe.checked;
    jump.length = 1;
    for (const row of rows) {
      const n = Number(row.dataset.chapter), bookmark = bookmarks.get(n);
      const status = finished.has(n) ? 'finished' : bookmark ? 'current' : 'unread';
      const current = status === 'current';
      row.querySelector('.chapter-state').textContent = current ? '讀到第 '+bookmark.page+' 頁' :
        status === 'finished' ? '已讀完' : '未讀';
      const concealed=safe.checked&&!finished.has(n);
      row.classList.toggle('concealed',concealed);
      row.dataset.status=status;
      row.querySelector('.open-chapter').setAttribute('aria-label','讀'+label(n)+(concealed?'': ' '+row.querySelector('h2').textContent)+'漫畫');
      row.hidden = filter.value !== 'all' && filter.value !== status;
      if (!row.hidden) jump.add(new Option(label(n),String(n)));
    }
    if (view === 'chapters') note.textContent = jump.length > 1 ? '' : '沒有符合的章回，試試「全部章回」。';
  }
  filter.onchange = menu;
  jump.onchange = () => {
    const row = rowFor(Number(jump.value));
    if (!row) return;
    row.querySelector('.open-chapter').focus({preventScroll:true});
    row.scrollIntoView({block:'center'});
  };
  const getPanels = () => panelsTask ??= import(resources.index)
    .then(data => buildPanels(data.default))
    .catch(error => {panelsTask = null;throw error;});
  const link = (name,url) => {
    const a = make('a',name);
    a.href = url;
    return a;
  };
  async function share(item,feedback) {
    const url = panelLink(item).href;
    if (navigator.share) {
      try {await navigator.share({title:'《金瓶梅詞話漫畫》'+label(item.n),url});return;}
      catch (e) {if (e.name === 'AbortError') return;}
    }
    try {await navigator.clipboard.writeText(url);feedback.textContent = '連結已複製';}
    catch {window.prompt('複製這一格的連結',url);}
  }
  function addResults() {
    const batch = results.slice(shown,shown+8);
    shown += batch.length;
    for (const item of batch) {
      const row = make('li'), body = make('div'), image = make('img');
      const heading = label(item.n)+' · 第 '+item.page+' 頁 · 第 '+item.panel+' 格';
      const open = link('',panelLink(item));
      image.src = (item.image.includes('/insert-')?resources.localImages:resources.images)+item.image;
      image.alt = item.alt;
      image.loading = 'lazy';
      const phrase = view === 'find-panels' ? keywords.value.trim() : '';
      const excerpt = phrase && (field.value === 'alt' || !item.text.includes(phrase)) ? item.alt : item.text || item.alt;
      const line = make('p');
      if (phrase && excerpt.includes(phrase)) {
        const [start,...rest] = excerpt.split(phrase);
        line.append(start,make('mark',phrase),rest.join(phrase));
      } else line.textContent = excerpt.length<=3 && item.alt ? excerpt+'　'+item.alt : excerpt;
      body.append(make('strong',heading),line);
      if(view==='find-panels')open.append(body,image);
      else open.append(image,body);
      const controls = make('div'), feedback = make('span');
      controls.className = 'panel-links';
      feedback.setAttribute('role','status');
      controls.append(link('讀這格',open.href));
      for(const [edition,anchor,folder] of [['詞話本',item.source,''],['崇禎本',item.chongzhen,'chongzhen/']]){
        if(!anchor)continue;
        const chapter=anchor.split('-')[1];
        const source=new URL('../'+folder+chapter+'/',rowFor(item.n).querySelector('.links a').href);
        source.search=new URLSearchParams({comicPage:item.page,panel:item.panel});
        if(item.id)source.searchParams.set('frame',item.id);
        source.hash=anchor;
        controls.append(link(edition,source));
      }
      const button = make('button','分享這格');
      button.onclick = () => share(item,feedback);
      controls.append(button,feedback);
      row.append(open,controls);
      list.append(row);
    }
    el('more-panels').hidden = shown >= results.length;
  }
  function people(items) {
    const available = cast.map(person => ({person,story:items.filter(item => inStory(item,person))}))
      .filter(entry => entry.story.length);
    const previous = character.value;
    character.replaceChildren(...available.map(({person}) => new Option(person.name,person.slug)));
    character.disabled = !available.length;
    if (!available.length) return [];
    const {person,story} = available.find(entry => entry.person.slug === previous) || available[0];
    character.value = person.slug;
    const profile = el('profile');
    profile.append(make('p',person.intro+' 以下依章回列出精選場景和署名台詞。'));
    if (!safe.checked) {
      profile.append(link('角色研究館（含後續情節）',resources.portraits+person.slug+'/'));
      if (person.photos) profile.append(link('角色寫真',resources.photos+'#pb-'+person.slug));
    }
    return story;
  }
  const random = items => items.length ? [items[Math.floor(Math.random()*items.length)]] : [];
  function choose(index) {
    const items = [...index.values()].filter(item => !safe.checked || seen(item,library));
    if (view === 'find-panels') return search(items,keywords.value,field.value);
    if (view === 'people') return people(items);
    if (view === 'discover') {
      if (pick === 'random') return random(items);
      if (pick === 'scenes') return items.filter(item => highlights.includes(place(item)));
      const day = new Date();
      const count = Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())/86400000;
      return items.length ? [items[count % items.length]] : [];
    }
    const {latest,bookmarks,favorites} = library;
    const marks = pick === 'recent' ? [...bookmarks.values()].sort((a,b) =>
      Number(b.n === latest?.n)-Number(a.n === latest?.n) || (b.updatedAt || 0)-(a.updatedAt || 0)) : favorites;
    const byId = new Map(Array.from(index.values(),item=>[item.id,item]));
    const selected = marks.map(mark => findPanel(mark,index,byId)).filter(Boolean);
    return pick === 'revisit' ? random(selected) : selected;
  }
  async function render() {
    const token = ++generation;
    list.replaceChildren();
    el('profile').replaceChildren();
    el('more-panels').hidden = true;
    document.querySelectorAll('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pick === pick)));
    if (view === 'chapters') return;
    if (view === 'find-panels' && !keywords.value.trim()) {
      note.textContent = '輸入人名、台詞或場景，就能跳到對應畫格。';
      return;
    }
    note.textContent = '正在找畫格…';
    try {
      const index = await getPanels();
      if (token !== generation) return;
      results = choose(index);
      shown = 0;
      if (results.length) {
        note.textContent = view === 'discover' || pick === 'revisit' ? '' : '共 '+results.length+' 格';
        addResults();
      } else if (view === 'my-book') {
        note.textContent = pick === 'recent' ? '讀過漫畫後，這裡會留下每回上次讀到的位置。' : '按畫格下的「☆ 收藏」，就能在這裡找到它。';
      } else {
        note.textContent = safe.checked ? '已讀範圍裡還沒有符合的畫格。' : '找不到符合的畫格，試試更短的詞。';
      }
    } catch {
      if (token === generation) note.textContent = '畫格暫時無法載入，請稍後重試。仍可從章回目錄閱讀。';
    }
  }
  function selectView(id) {
    view = id;
    pick = view === 'discover' ? 'today' : view === 'my-book' ? 'recent' : '';
    nav.forEach(button => {
      const active = button.getAttribute('aria-controls') === view;
      button.setAttribute('aria-pressed',String(active));
      el(button.getAttribute('aria-controls')).hidden = !active;
    });
    el('chapter-filters').hidden = view !== 'chapters';
    el('spoiler-choice').hidden = view === 'my-book';
    menu();
    render();
  }
  nav.forEach(button=>button.onclick=()=>{
    selectView(button.getAttribute('aria-controls'));
    if (view === 'find-panels') {
      el('comic-shelf').scrollIntoView({block:'start'});
      keywords.focus({preventScroll:true});
    }
  });
  document.querySelector('.skip').onclick=()=>{
    selectView('chapters');
    el('chapters').focus({preventScroll:true});
  };
  el('panel-search').onsubmit = event => {event.preventDefault();render();};
  keywords.oninput = field.onchange = character.onchange = render;
  el('more-panels').onclick = addResults;
  document.querySelectorAll('[data-pick]').forEach(button=>{
    button.onclick=()=>{pick=button.dataset.pick;render();};
  });
  safe.onchange = () => {
    try {write('hide-spoilers',safe.checked);} catch {}
    menu();render();
  };

  const backupNote = el('backup-note');
  el('save-backup').onclick = () => {
    const {bookmarks,finished,latest,favorites} = readShelf();
    const data = {format:'swanky.comic.backup.v1',bookmarks:[...bookmarks.values()],finished:[...finished],latest,favorites};
    const url = URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
    const download = link('',url);
    download.download = '金瓶梅漫畫書房-'+new Date().toISOString().slice(0,10)+'.json';
    download.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    backupNote.textContent = '備份包含 '+bookmarks.size+' 回閱讀位置和 '+favorites.length+' 格收藏。';
  };
  const filePicker = el('backup-file');
  el('restore-backup').onclick = () => filePicker.click();
  filePicker.onchange = async () => {
    const [file] = filePicker.files;
    if (!file) return;
    filePicker.value = '';
    let data;
    try {
      if (file.size > 2*1024*1024) throw Error('Oversized backup');
      data = readBackup(JSON.parse(await file.text()),await getPanels());
    } catch {
      backupNote.textContent = '無法讀取備份，請確認檔案和網路連線。原有紀錄已保留。';
      return;
    }
    const current = readShelf();
    try {
      for (const mark of data.bookmarks) if (!current.bookmarks.has(mark.n)) write('chapter.v2.'+mark.n,mark);
      for (const n of data.finished) write('finished.'+n,true);
      if (!current.latest && data.latest) write('last-chapter',data.latest);
      const stars = new Map([...current.favorites,...data.favorites].map(m => [place(m),m]));
      write('favorites',[...stars.values()]);
      backupNote.textContent = '已合併備份。目前有 '+stars.size+' 格收藏。';
    } catch {
      backupNote.textContent = '無法全部還原，請檢查瀏覽器可用空間後再試。';
    }
    refresh();
  };
  function refresh() {
    const keepResults=view==='find-panels'&&!safe.checked;
    safe.checked = read('hide-spoilers') === true;
    layout(read('layout')==='compact');
    library = readShelf();
    menu();
    if(!keepResults||safe.checked)render();
  }
  library = readShelf();
  el('comic-shelf').hidden = false;
  selectView(nav.find(button=>'#'+button.getAttribute('aria-controls') === location.hash)?.getAttribute('aria-controls') || 'chapters');
  window.addEventListener('pageshow',event=>{if (event.persisted) refresh();});
  window.addEventListener('storage',event=>{if (!event.key || event.key.startsWith(prefix)) refresh();});
})();
