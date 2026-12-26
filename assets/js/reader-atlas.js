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

// Who belongs together: the "一起看" links on the cards, a photographer named in a topic title,
// and characters who share a name across two novels.
export function relate(cards) {
  const links = new Map(cards.map(card => [card.id, new Set()]));
  const join = (a, b) => {
    if (a === b || !links.has(a) || !links.has(b)) return;
    links.get(a).add(b);
    links.get(b).add(a);
  };
  for (const card of cards) for (const other of card.related) join(card.id, other);
  const heroes = new Map();
  for (const card of cards.filter(x => x.group === 'books')) {
    if (heroes.has(card.title)) join(card.id, heroes.get(card.title));
    else heroes.set(card.title, card.id);
  }
  const photos = cards.filter(x => x.group === 'photo');
  for (const person of photos.filter(x => x.kind === '人物')) {
    const keys = [person.title, person.alias].filter(Boolean);
    for (const topic of photos) if (keys.some(key => topic.title.includes(key))) join(person.id, topic.id);
  }
  return links;
}

// The opening wall of names. A light walks from name to name until the visitor's pointer takes over.
function initWall(root) {
  const wall = root.querySelector('#ca-wall');
  const [over, name, note] = wall.querySelector('[data-peek]').children;
  const svg = wall.querySelector('.ca-lines');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const bands = window.matchMedia('(max-width: 1100px)');
  const tags = new Map();
  let rows = [], links = new Map(), stops = [], lit = [], turn = 0, timer = 0, held = false, seen = false, slid = false;

  function point(tag) {
    const a = tag.getBoundingClientRect();
    const b = wall.getBoundingClientRect();
    return [a.left + a.width / 2 - b.left, a.top + a.height / 2 - b.top];
  }
  function clear() {
    lit.forEach(x => x.classList.remove('is-on','is-near'));
    lit = [];
    svg.replaceChildren();
  }
  function light(row, follow) {
    const tag = tags.get(row.node.id);
    if (!tag || lit[0] === tag) return;
    clear();
    const near = [...links.get(row.node.id) || []].map(id => tags.get(id)).filter(x => x && !x.classList.contains('is-out'));
    lit = [tag, ...near];
    tag.classList.add('is-on');
    near.forEach(x => x.classList.add('is-near'));
    wall.dataset.lit = row.group;
    over.textContent = row.node.querySelector('.ca-overline').textContent;
    name.textContent = row.node.querySelector('h3').textContent;
    note.textContent = row.node.querySelector('p').textContent;
    if (bands.matches) {
      // On a narrow screen each field is a strip that slides to the name.
      const strip = tag.closest('.ca-names');
      const left = strip.scrollLeft + tag.getBoundingClientRect().left - strip.getBoundingClientRect().left;
      if (!follow) strip.scrollTo({left:left - strip.clientWidth / 2 + tag.offsetWidth / 2, behavior:still.matches ? 'instant' : 'smooth'});
      return;
    }
    const [x, y] = point(tag);
    if (!follow) {
      wall.style.setProperty('--x', x + 'px');
      wall.style.setProperty('--y', y + 'px');
    }
    svg.replaceChildren(...near.map((other, i) => {
      const [u, v] = point(other);
      const path = document.createElementNS('http://www.w3.org/2000/svg','path');
      path.setAttribute('d', `M${x} ${y}Q${(x + u) / 2 + (v - y) * .2} ${(y + v) / 2 - (u - x) * .2} ${u} ${v}`);
      path.setAttribute('pathLength', '1');
      path.style.animationDelay = i * 70 + 'ms';
      return path;
    }));
  }
  function walk(wait = 0) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (held || !seen || document.hidden || (slid && bands.matches)) return;
      const open = row => {
        const tag = tags.get(row.node.id);
        const box = tag.getBoundingClientRect();
        return !tag.classList.contains('is-out') && box.bottom > 60 && box.top < innerHeight;
      };
      const route = stops.some(open) ? stops : rows;
      for (let i = 0; i < route.length; i++) {
        const row = route[turn++ % route.length];
        if (!open(row)) continue;
        light(row);
        break;
      }
      if (!still.matches) walk(4600);
    }, wait);
  }
  function measure() {
    for (const strip of wall.querySelectorAll('.ca-names')) {
      const line = strip.firstElementChild;
      strip.style.removeProperty('--band');
      if (!bands.matches) continue;
      line.style.cssText = 'width:max-content;white-space:nowrap';
      const lines = strip.dataset.names === 'books' ? 5 : 3;
      const width = line.scrollWidth / lines * 1.06 + 90;
      line.style.cssText = '';
      strip.style.setProperty('--band', Math.max(width, strip.clientWidth) + 'px');
    }
    clear();
    walk();
  }

  wall.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || bands.matches) return;
    held = true;
    clearTimeout(timer);
    const box = wall.getBoundingClientRect();
    wall.classList.add('is-held');
    wall.style.setProperty('--x', event.clientX - box.left + 'px');
    wall.style.setProperty('--y', event.clientY - box.top + 'px');
    const tag = event.target.closest('.ca-names a');
    const row = tag && rows.find(x => '#' + x.node.id === tag.hash);
    if (row) light(row, true);
  });
  // On a narrow screen, a strip the visitor has slid by hand stays where they left it.
  for (const type of ['pointerdown','wheel']) wall.addEventListener(type, event => {
    if (event.target.closest('.ca-names')) slid = true;
  }, {passive:true});
  wall.addEventListener('pointerleave', () => {
    held = false;
    wall.classList.remove('is-held');
    walk(2600);
  });
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen) walk(lit.length ? 1200 : 0);
  }, {threshold:.05}).observe(wall);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) walk(1200); });
  let wide = innerWidth;
  window.addEventListener('resize', () => {
    if (innerWidth === wide) return;
    wide = innerWidth;
    clearTimeout(timer);
    timer = setTimeout(measure, 200);
  });
  document.fonts?.ready.then(measure);

  return {
    // Personal entries hang on the same wall, in the field the visitor chose.
    load(next) {
      rows = next;
      over.textContent = name.textContent = note.textContent = '';
      wall.querySelectorAll('.is-own').forEach(tag => tag.remove());
      tags.clear();
      for (const tag of wall.querySelectorAll('.ca-names a')) tags.set(tag.hash.slice(1), tag);
      for (const row of rows.filter(x => x.own)) {
        const tag = document.createElement('a');
        tag.href = '#' + row.node.id;
        tag.tabIndex = -1;
        tag.className = 'is-own';
        tag.textContent = row.node.querySelector('h3').textContent;
        wall.querySelector('[data-names="' + row.group + '"] > div').prepend(tag, ' ');
        tags.set(row.node.id, tag);
      }
      links = relate(rows.map(row => ({
        id:row.node.id, group:row.group, kind:row.kind,
        title:row.node.querySelector('h3').textContent.trim(),
        alias:row.node.querySelector('small')?.textContent.trim(),
        related:[...row.node.querySelectorAll('.ca-related a')].map(a => a.hash.slice(1)),
      })));
      // Visit the fields in turn, starting from the names with someone to meet.
      const queues = areas.map(id => rows.filter(x => x.group === id && !x.own)
        .sort((a, b) => Math.sign(links.get(b.node.id).size) - Math.sign(links.get(a.node.id).size)));
      stops = [];
      for (let i = 0; i < 8; i++) for (const queue of queues) if (queue[i]) stops.push(queue[i]);
      measure();
    },
    // The wall answers the search box and filters below it.
    sync(all, stars) {
      for (const row of rows) {
        const tag = tags.get(row.node.id);
        if (!tag) continue;
        tag.classList.toggle('is-out', !all && row.node.hidden);
        tag.classList.toggle('is-mine', row.own || stars.has(row.node.id));
      }
      if (lit[0]?.classList.contains('is-out')) {
        clear();
        walk(150);
      }
    },
  };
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
  const wall = initWall(root);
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
    root.classList.toggle('is-browsing',!choosing && !mine);
    wall.sync(choosing,saved);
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
    wall.load(rows);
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
  root.addEventListener('click',event=>{
    const link = event.target.closest('[data-area],.ca-names a,.ca-related a,a[href="#gould-study"]');
    if (!link || event.ctrlKey||event.metaKey||event.shiftKey||event.altKey) return;
    if (location.hash===link.hash) { event.preventDefault(); navigate(); }
  });
  window.addEventListener('hashchange',navigate);
  query.oninput = filter;
  role.onchange = filter;
  kind.onchange = () => {role.value='';refreshRoles();filter();};
  only.onclick = () => {removeHash();reset('',!mine);};
  get('#ca-clear').onclick = () => {removeHash();reset('',false,true);query.focus();};
  for (const button of all('[data-new]')) button.onclick = () => edit();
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
