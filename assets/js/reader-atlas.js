const KEY = 'swanky.reader-atlas.v1';
const empty = () => ({version:1, stars:[], items:[]});
const clean = value => value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
const kinds = ['人物','團體','作品','事物','小說角色'];
const areas = ['music','art','photo','books','tech','crypto'];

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

// The link in the preview is the card's own link with the name put in: 看作品與生平 becomes 看 Kate Moss 的作品與生平.
export function invite(name, source) {
  if (/^[讀聽]/.test(source)) return source;
  if (!source.startsWith('看')) return '接著看「' + source + '」';
  return '看' + (/^[ -~]+$/.test(name) ? ' ' + name + ' ' : name) + '的' + source.slice(1);
}

// The wall of names. A light walks from name to name until the visitor's pointer takes over.
function initWall(root) {
  const wall = root.querySelector('#ca-wall');
  const peek = root.querySelector('[data-peek]');
  const [over, name, note, go] = ['over','name','note','go'].map(key => peek.querySelector('[data-' + key + ']'));
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const tags = new Map();
  const inView = new Set();
  let rows = [], links = new Map(), stops = [], lit = [], turn = 0, timer = 0, rest = 0, under = null, held = false;

  function place(x, y) {
    wall.style.setProperty('--x', x + 'px');
    wall.style.setProperty('--y', y + 'px');
  }
  function light(row, follow) {
    const tag = tags.get(row.node.id);
    if (!tag || lit[0] === tag) return;
    lit.forEach(x => x.classList.remove('is-on','is-near'));
    const near = [...links.get(row.node.id) || []].map(id => tags.get(id)).filter(Boolean);
    lit = [tag, ...near];
    tag.classList.add('is-on');
    near.forEach(x => x.classList.add('is-near'));
    const title = row.node.querySelector('h3').textContent;
    const link = row.node.querySelector('.ca-links a');
    peek.className = 'ca-peek ca-tone--' + row.group;
    over.textContent = row.node.querySelector('.ca-overline').textContent;
    name.textContent = title;
    note.textContent = row.node.querySelector('p').textContent;
    go.hidden = !link;
    if (link) {
      go.href = link.href;
      go.textContent = invite(title, link.textContent.replace('↗','').trim()) + ' →';
    }
    if (follow) return;
    const a = tag.getBoundingClientRect();
    const b = wall.getBoundingClientRect();
    place(a.left + a.width / 2 - b.left, a.top + a.height / 2 - b.top);
  }
  function walk(wait = 0) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (held || !inView.size || !stops.length || document.hidden) return;
      const shown = stops.filter(row => {
        const tag = tags.get(row.node.id);
        const box = tag.getBoundingClientRect();
        return tag.style.visibility !== 'hidden' && box.bottom > 60 && box.top < innerHeight;
      });
      const route = shown.length ? shown : stops;
      light(route[turn++ % route.length]);
      if (!still.matches) walk(4600);
    }, wait);
  }
  function hold(on) {
    held = on;
    clearTimeout(timer);
    if (!on) walk(2600);
  }
  // On a phone each field prints its first rows only. A name that would be cut in half is left out.
  function fit() {
    const cut = new Set([...tags.values()].filter(tag => {
      const box = tag.parentElement;
      return tag.offsetTop + tag.offsetHeight > box.offsetTop + box.clientHeight + 3;
    }));
    for (const tag of tags.values()) tag.style.visibility = cut.has(tag) ? 'hidden' : '';
  }

  wall.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    if (!held) hold(true);
    const box = wall.getBoundingClientRect();
    wall.classList.add('is-held');
    place(event.clientX - box.left, event.clientY - box.top);
    const tag = event.target.closest('.ca-names a');
    if (tag === under) return;
    under = tag;
    clearTimeout(rest);
    const row = tag && rows.find(x => '#' + x.node.id === tag.hash);
    // Names the pointer only crosses, on its way up to the preview, do not replace what is there.
    if (row) rest = setTimeout(light, 110, row, true);
  });
  wall.addEventListener('pointerleave', () => {
    under = null;
    clearTimeout(rest);
    wall.classList.remove('is-held');
    hold(false);
  });
  for (const type of ['pointerenter','focusin']) peek.addEventListener(type, () => hold(true));
  for (const type of ['pointerleave','focusout']) peek.addEventListener(type, () => hold(false));
  const watch = new IntersectionObserver(entries => {
    for (const x of entries) inView[x.isIntersecting ? 'add' : 'delete'](x.target);
    if (inView.size && !held) walk(lit.length ? 1200 : 0);
  });
  watch.observe(wall);
  watch.observe(peek);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !held) walk(1200); });
  new ResizeObserver(fit).observe(wall);
  document.fonts?.ready.then(fit);

  return {
    // Personal entries hang on the same wall, in the field the visitor chose.
    load(next) {
      rows = next;
      lit.forEach(x => x.classList.remove('is-on','is-near'));
      lit = [];
      wall.querySelectorAll('.is-own').forEach(tag => tag.remove());
      tags.clear();
      for (const tag of wall.querySelectorAll('.ca-names a')) tags.set(tag.hash.slice(1), tag);
      for (const row of rows.filter(x => x.own)) {
        const tag = document.createElement('a');
        tag.href = '#' + row.node.id;
        tag.tabIndex = -1;
        tag.className = 'is-own';
        tag.textContent = row.node.querySelector('h3').textContent;
        wall.querySelector('[data-names="' + row.group + '"]').prepend(tag);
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
      fit();
      walk();
    },
    mark(stars) {
      for (const row of rows) tags.get(row.node.id)?.classList.toggle('is-mine', row.own || stars.has(row.node.id));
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
  const tools = get('#ca-tools');
  const wide = window.matchMedia('(min-width: 1101px)');
  const wall = initWall(root);
  let area = '', mine = false, editing = '', rows = [], state = empty();
  let showAll = false;
  let canWrite = true;
  let quiet = 0;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) state = mergeBackup(state,JSON.parse(saved));
  } catch {
    canWrite = false;
    status.textContent = '無法讀取原有名單。新變更只留在這一頁，請先下載備份。';
  }
  function save(message) {
    clearTimeout(quiet);
    try {
      if (!canWrite) throw new Error();
      localStorage.setItem(KEY,JSON.stringify(state));
      status.textContent = message;
      quiet = setTimeout(() => { status.textContent = ''; },5000);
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
    let count = 0, elsewhere = 0;
    for (const row of rows) {
      const starred = saved.has(row.node.id);
      const here = !area || row.group === area;
      const match = (!mine || row.own || starred) && (!role.value || row.roles.includes(role.value))
        && (!kind.value || row.kind === kind.value) && words.every(word => row.search.includes(word));
      row.node.hidden = choosing || !here || !match;
      if (match) here ? count++ : elsewhere++;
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
    root.classList.toggle('is-wall',choosing);
    root.classList.toggle('is-listing',!choosing);
    wall.mark(saved);
    const label = area ? get('#'+area+'-title').textContent : '全部領域';
    get('#ca-count').textContent = choosing ? '' : label+'　／　'+(mine?'我的名單　':'')+count+' 筆';
    const bare = mine && !state.items.length && !state.stars.length;
    const other = !count && !!elsewhere;
    get('#ca-none').hidden = !bare;
    get('#ca-other').hidden = !other;
    get('#ca-widen').textContent = '看其他領域的 '+elsewhere+' 筆';
    get('#ca-empty').hidden = choosing || bare || other || !!count;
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
  // Keep the field menu and the first entries on screen when the list changes under the visitor.
  function settle() {
    const menu = get('.ca-tabs');
    const box = menu.getBoundingClientRect();
    if (box.top < 70 || box.bottom > innerHeight * .62) menu.scrollIntoView({block:'start'});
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
      settle();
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
  query.onkeydown = event => {
    if (event.key !== 'Enter' || event.isComposing) return;
    if (!wide.matches) query.blur();
    settle();
  };
  role.onchange = filter;
  kind.onchange = () => {role.value='';refreshRoles();filter();};
  only.onclick = () => {removeHash();reset('',!mine);if (mine) settle();};
  get('#ca-clear').onclick = () => {
    removeHash();
    reset('',false,true);
    if (wide.matches) query.focus();
    settle();
  };
  get('#ca-widen').onclick = () => {removeHash();area='';refreshRoles();filter();settle();};
  get('#ca-back').onclick = () => {removeHash();reset();root.scrollIntoView();};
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
      settle();
    } catch {
      status.textContent = '無法辨識這份備份，原本的名單沒有變動。';
    } finally { file.value=''; }
  };
  // The filters and the visitor's own list are always open on a wide screen; on a phone they fold under one line.
  tools.open = wide.matches;
  wide.onchange = () => { tools.open = wide.matches; };
  index();
  all('[data-enhance]').forEach(el=>el.hidden=false);
  navigate();
}
if (typeof document !== 'undefined') {
  const root = document.querySelector('.collection-atlas');
  if (root) init(root);
}
