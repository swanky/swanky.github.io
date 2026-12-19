const KEY = 'swanky.reader-atlas.v1';
const empty = () => ({version:1, stars:[], items:[]});
const clean = value => value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
const kinds = ['人物','團體','作品','事物','小說角色'];
const areas = ['music','photo','art','books','tech','crypto'];

export function validEntry(x) {
  if (!x || !areas.includes(x.area) || !kinds.includes(x.kind)) return false;
  const limits = {title:90, role:64, note:500, url:1200};
  if (!Object.entries(limits).every(([key,len]) => typeof x[key] === 'string' && x[key].length <= len)) return false;
  if (!x.title.trim() || typeof x.id !== 'string' || !/^personal-[a-z0-9-]{1,64}$/.test(x.id)) return false;
  if (!x.url) return true;
  try {
    const u = new URL(x.url);
    return u.protocol === 'https:' && !u.username && !u.password;
  } catch { return false; }
}

// Keep edits already on this device when importing a second copy.
export function mergeBackup(state, data) {
  if (data?.version !== 1 || !Array.isArray(data.stars) || !Array.isArray(data.items)
    || !data.stars.every(s => typeof s === 'string' && /^[a-z0-9-]{1,140}$/.test(s))
    || !data.items.every(validEntry)) throw new Error('Invalid backup');
  const items = new Map(state.items.map(x => [x.id,x]));
  for (const x of data.items) if (!items.has(x.id)) items.set(x.id,x);
  return {version:1, stars:[...new Set([...state.stars,...data.stars])], items:[...items.values()]};
}

function init(root) {
  const get = s => root.querySelector(s);
  const all = s => [...root.querySelectorAll(s)];
  const elem = (tag,text,cls) => {
    const node = document.createElement(tag);
    node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const query = get('#ca-query');
  const role = get('#ca-role');
  const kind = get('#ca-kind');
  const only = get('#ca-only');
  const groups = all('[data-group]');
  const tabs = all('[data-area]');
  const dialog = get('#ca-editor');
  const form = dialog.querySelector('form');
  const status = get('#ca-status');
  let area = '', mine = false, editing = '', rows = [], state = empty();
  let showAll = false;
  let canWrite = true;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) state = mergeBackup(state,JSON.parse(saved));
  } catch {
    canWrite = false;
    status.textContent = '無法讀取原有名單。新變更只留在這一頁，請先下載備份。';
  }
  function save(message) {
    try {
      if (!canWrite) throw new Error();
      localStorage.setItem(KEY,JSON.stringify(state));
      status.textContent = message;
    } catch {
      status.textContent = '無法儲存在這台裝置。離開這頁前請先下載備份。';
    }
  }
  function refreshRoles() {
    const prev = role.value;
    const set = new Set(rows.filter(x => (!area || x.group === area)
      && (!kind.value || x.kind === kind.value)).flatMap(x => x.roles));
    role.replaceChildren(new Option('全部',''), ...[...set].map(r => new Option(r,r)));
    if (set.has(prev)) role.value = prev;
  }
  function filter() {
    const words = query.value.trim().split(/\s+/).map(clean).filter(Boolean);
    const choosing = !showAll && !area && !mine && !words.length && !kind.value && !role.value;
    const saved = new Set(state.stars);
    let count = 0;
    for (const row of rows) {
      const starred = saved.has(row.node.id);
      row.node.hidden = choosing || (area && row.group !== area) || (mine && !row.own && !starred)
        || (role.value && !row.roles.includes(role.value)) || (kind.value && row.kind !== kind.value)
        || !words.every(word => row.search.includes(word));
      if (!row.node.hidden) count++;
      if (!row.own) {
        const b = row.node.querySelector('[data-star]');
        b.setAttribute('aria-pressed',String(starred));
        b.textContent = starred ? '已收藏' : '＋ 收藏';
      }
    }
    for (const group of groups) group.hidden = !group.querySelector('.ca-card:not([hidden])');
    for (const tab of tabs) {
      tab.setAttribute('aria-current',String(tab.dataset.area === area));
      tab.querySelector('span').textContent = rows.filter(x => x.group === tab.dataset.area).length;
    }
    only.setAttribute('aria-pressed',String(mine));
    const label = area ? get('#'+area+'-title').textContent : '全部領域';
    get('#ca-count').textContent = choosing
      ? '選一個主題，或輸入名字搜尋。'
      : label+'　／　'+(mine?'我的名單　':'')+count+' 筆';
    get('#ca-empty').hidden = choosing || !!count;
  }
  function index() {
    all('[data-own]').forEach(node => node.remove());
    for (const x of state.items) {
      const card = elem('article','','ca-card ca-personal');
      card.tabIndex = -1;
      card.id = x.id;
      Object.assign(card.dataset,{own:'',kind:x.kind,role:x.role});
      card.append(elem('div','自訂　／　'+x.kind+(x.role?'　／　'+x.role:''),'ca-overline'),elem('h3',x.title),elem('p',x.note));
      const links = elem('div','','ca-links');
      if (x.url) {
        const a = elem('a','看資料 ↗');
        a.href = x.url;
        a.rel = 'noreferrer';
        links.append(a);
      }
      for (const [key,text] of [['edit','編輯'],['remove','刪除']]) {
        const b = elem('button',text);
        b.type = 'button';
        b.dataset[key] = '';
        b.setAttribute('aria-label',text+'「'+x.title+'」');
        links.append(b);
      }
      card.append(links);
      get('#'+x.area+' .ca-grid').prepend(card);
    }
    rows = all('.ca-card').map(node => {
      const own = node.hasAttribute('data-own');
      const group = node.closest('section').id;
      const roles = node.dataset.role.split(/[、,，]/).map(s=>s.trim()).filter(Boolean);
      const text = [...node.children].filter(el=>!el.matches('.ca-links')).map(el=>el.textContent).join(' ');
      if (!own && !node.querySelector('[data-star]')) {
        const b = elem('button','收藏');
        b.type = 'button';
        b.dataset.star = '';
        b.setAttribute('aria-label','收藏「'+node.querySelector('h3').textContent+'」');
        node.querySelector('.ca-links').append(b);
      }
      return {node,group,own,roles,kind:node.dataset.kind,search:clean(text+' '+get('#'+group+'-title').textContent)};
    });
    refreshRoles();
    filter();
  }
  function reset(next='',saved=false,all=false) {
    showAll = all;
    area = next;
    mine = saved;
    query.value = kind.value = role.value = '';
    refreshRoles();
    filter();
  }
  function navigate() {
    const hash = location.hash.slice(1);
    if (hash === 'shelf' || hash === 'main') return;
    const target = document.getElementById(hash);
    if (target?.closest('#gould-study')) {
      reset('music');
      get('#gould-study').open = true;
      target.scrollIntoView({block:'start'});
    } else if (target?.matches('.ca-card')) {
      reset(target.closest('section').id);
      target.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    } else if (areas.includes(hash)) {
      reset(hash);
      get('#shelf').scrollIntoView();
    } else if (!hash) reset();
  }
  function removeHash() {
    if (location.hash) history.replaceState(null,'',location.pathname+location.search);
  }
  function edit(item) {
    editing = item?.id || '';
    form.reset();
    get('#ca-new-title').textContent = item ? '編輯我的條目' : '新增到我的名單';
    get('#ca-editor [role="alert"]').textContent = '';
    form.elements.area.value = area || areas[0];
    if (item) for (const key of ['title','area','kind','role','note','url']) form.elements[key].value = item[key];
    dialog.showModal();
    form.elements.title.focus();
  }
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    const card = button?.closest('.ca-card');
    if (!card) return;
    if (button.hasAttribute('data-star')) {
      const on = !state.stars.includes(card.id);
      state.stars = on ? [...state.stars,card.id] : state.stars.filter(s=>s!==card.id);
      save(on?'已收藏。':'已取消收藏。');
      filter();
    } else if (button.hasAttribute('data-edit')) edit(state.items.find(x=>x.id===card.id));
    else if (button.hasAttribute('data-remove') && confirm('從這台裝置刪除「'+card.querySelector('h3').textContent+'」？')) {
      state.items = state.items.filter(x=>x.id!==card.id);
      save('已刪除這筆自訂條目。');
      index();
    }
  });
  for (const link of all('[data-area],.ca-related a,a[href="#gould-study"]')) link.addEventListener('click',event=>{
    if (event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return;
    if (location.hash===link.hash) { event.preventDefault(); navigate(); }
  });
  window.addEventListener('hashchange',navigate);
  query.oninput = filter;
  role.onchange = filter;
  kind.onchange = () => {role.value='';refreshRoles();filter();};
  only.onclick = () => {removeHash();reset('',!mine);};
  get('#ca-clear').onclick = () => {removeHash();reset('',false,true);query.focus();};
  get('[data-new]').onclick = () => edit();
  get('[data-cancel]').onclick = () => dialog.close();
  form.onsubmit = event => {
    event.preventDefault();
    const data = new FormData(form);
    const item = {id:editing || 'personal-'+crypto.randomUUID()};
    for (const [k,v] of data) item[k]=v.trim();
    if (!validEntry(item)) {
      get('#ca-editor [role="alert"]').textContent='名稱不能空白。網址請用 https:// 開頭，不要放帳號或密碼。';
      return;
    }
    state.items = [...state.items.filter(x=>x.id!==item.id),item];
    save('已加入這台裝置的名單。');
    dialog.close();
    removeHash();
    index();
    reset('',true);
    const target = document.getElementById(item.id);
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'center'});
  };
  get('[data-backup]').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
    a.download = 'swanky-atlas-'+new Date().toISOString().slice(0,10)+'.json';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  };
  const file = get('#ca-file');
  get('[data-load]').onclick = () => file.click();
  file.onchange = async () => {
    const input = file.files[0];
    if (!input) return;
    try {
      const next = mergeBackup(state,JSON.parse(await input.text()));
      state = next;
      save('已合併名單。重複的條目保留這台裝置的版本。');
      removeHash();
      index();
      reset('',true);
    } catch {
      status.textContent = '無法辨識這份備份，原本的名單沒有變動。';
    } finally { file.value=''; }
  };
  index();
  all('[data-enhance]').forEach(el=>el.hidden=false);
  navigate();
}
if (typeof document !== 'undefined') {
  const root = document.querySelector('.collection-atlas');
  if (root) init(root);
}
