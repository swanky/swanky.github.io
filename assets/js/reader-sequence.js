import { linkPractice } from './inline-practice.js';

const positions = ['開頭', '中段', '結尾'];

export function readOrder(value, size) {
  const empty = [null, null, null];
  if (!/^\d+-\d+-\d+$/.test(value || '')) return empty;
  const result = value.split('-').map(n => Number(n) - 1);
  return new Set(result).size === 3 && result.every(i => i >= 0 && i < size) ? result : empty;
}

// Choosing an already-used frame exchanges the two pages, including an empty one.
export function arrange(order, slot, frame) {
  const next = [...order];
  const used = order.indexOf(frame);
  if (used !== -1) next[used] = order[slot];
  next[slot] = frame;
  return next;
}

export function rotateMiddle([first, middle, last], size) {
  let i = middle;
  do { i = (i + 1) % size; } while (i === first || i === last);
  return [first, i, last];
}

function mount(root) {
  const get = selector => root.querySelector(selector);
  const slots = [...root.querySelectorAll('[data-slot]')];
  const frames = [...root.querySelectorAll('[data-frame]')];
  const info = frames.map(node => node.dataset);
  let order = readOrder(new URL(location.href).searchParams.get('order'), frames.length);
  let active = order.includes(null) ? 0 : 1;
  const past = [];
  const buttons = frames.map((figure, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', '選照片 ' + (i + 1) + '，' + info[i].name + '。' + figure.querySelector('img').alt);
    button.addEventListener('click', () => commit(arrange(order, active, i)));
    figure.append(button);
    figure.querySelector('[data-observation]').hidden = true;
    return button;
  });

  function draw() {
    const complete = !order.includes(null);
    slots.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === active));
      button.querySelector('strong').textContent = info[order[i]]?.name || '待選';
    });
    frames.forEach((figure, i) => {
      const index = order.indexOf(i);
      figure.querySelector('figcaption span').textContent = positions[index] || '';
      buttons[i].setAttribute('aria-pressed', String(index !== -1));
    });
    const summary = order.map((id, i) => info[id] ? positions[i] + '選了' + info[id].name : '').filter(Boolean).join('、');
    get('.sq-status').textContent = (summary ? summary + '。' : '') + (complete
      ? '可以看三頁了。想換' + positions[active] + '，再選一張。選到用過的照片會交換位置。'
      : '下一張放在' + positions[active] + '。');
    get('.sq-proof').hidden = !complete;
    get('[data-incomplete]').hidden = complete;
    get('.sq-tools a').hidden = !complete;
    get('[data-undo]').disabled = !past.length;
    const link = new URL(location.href);
    if (complete) {
      const selection = order.map(n => n + 1).join('-');
      link.searchParams.set('order', selection);
      if (!link.hash) link.hash = 'compare';
      // Share only the chosen three pages, without copying tracking parameters.
      get('[data-share-order]').href = '?order=' + selection + '#compare';
    } else {
      link.searchParams.delete('order');
    }
    if (link.href !== location.href) {
      try { history.replaceState(history.state, '', link); } catch { /* Local reading still works. */ }
    }
    if (!complete) return;
    const captions = order.map((id, i) => {
      const copy = frames[id].cloneNode(true);
      copy.querySelector('button').remove();
      copy.removeAttribute('data-frame');
      const photo = info[id];
      copy.querySelector('figcaption').textContent = positions[i] + '・' + photo.name;
      const notes = copy.querySelector('[data-observation]');
      notes.hidden = false;
      notes.textContent = [photo.scale, photo.pose, photo.gaze].join('、');
      return copy;
    });
    get('.sq-strip').replaceChildren(...captions);
    const sizes = order.map(id => info[id].scale);
    const change = sizes[0] === sizes[2] && sizes[0] !== sizes[1]
      ? '兩端都是' + sizes[0] + '，中間換成' + sizes[1] + '。'
      : new Set(sizes).size === 1
        ? '三張都是' + sizes[0] + '，這回只看手的動作，能看出變化嗎？'
        : '從' + sizes[0] + '到' + sizes[2] + '，你在哪一次翻頁察覺距離變了？';
    get('.sq-reading').textContent = order.map(id => info[id].name).join(' → ') + '。' + change
      + frames[order[1]].querySelector('[data-observation]').textContent;
  }
  function commit(next) {
    if (next.every((id, i) => order[i] === id)) return;
    if (!order.includes(null) && !next.includes(null)) past.push(order);
    order = next;
    active = order.includes(null) ? order.indexOf(null) : 1;
    draw();
  }

  slots.forEach((button, i) => button.addEventListener('click', () => { active = i; draw(); }));
  get('[data-middle]').onclick = () => commit(rotateMiddle(order, frames.length));
  get('[data-flip]').onclick = () => commit([order[2], order[1], order[0]]);
  get('[data-undo]').onclick = () => {
    if (!past.length) return;
    order = past.pop();
    draw();
    if (!past.length) get('[data-middle]').focus({preventScroll:true});
  };
  get('[data-example]').onclick = () => {
    commit([2, 6, 7]);
    get('.sq-tools a').focus();
  };
  get('[data-reset]').onclick = () => {
    past.length = 0;
    order = [null, null, null];
    active = 0;
    draw();
    slots[0].focus();
  };
  get('[data-seq-tools]').hidden = false;
  get('.sq-tools').hidden = false;
  draw();
  linkPractice(root);
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('.wr-sequence');
  if (root) mount(root);
}
