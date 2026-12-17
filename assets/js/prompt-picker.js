import { models, shareKey, matchesModel } from './prompt-models.js?v=20261217b';

const visible = Object.entries(models).filter(([, m]) => m.provider);
const providers = [...new Set(visible.map(([, m]) => m.provider))];
const el = id => document.getElementById('pc-' + id);
const picker = el('picker');
const find = el('find');
const versions = el('versions');

function draw(selected) {
  versions.replaceChildren();
  for (const provider of providers) {
    const group = visible.filter(([id, m]) => m.provider === provider && matchesModel(id, find.value));
    if (!group.length) continue;
    const title = document.createElement('h3');
    title.textContent = provider === 'Google' ? 'Google Gemini' : provider;
    versions.append(title);
    const options = document.createElement('div');
    options.className = 'pc-options';
    for (const [id, m] of group) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.model = shareKey(id);
      b.setAttribute('aria-pressed', String(id === selected));
      b.textContent = m.name;
      if (m.current) {
        const tag = document.createElement('small');
        tag.textContent = '新款';
        b.append(tag);
      }
      options.append(b);
    }
    versions.append(options);
  }
  if (!versions.childElementCount) versions.textContent = '沒有這個版本。試試系列名，或選「不限模型」。';
  versions.scrollTop = 0;
}

export function connectPicker(getModel, choose) {
  el('model').addEventListener('click', () => {
    find.value = '';
    draw(getModel());
    el('any').setAttribute('aria-pressed', String(getModel() === 'any'));
    picker.showModal();
    if (matchMedia('(min-width: 801px)').matches) find.focus();
    versions.querySelector('[aria-pressed=true]')?.scrollIntoView({block: 'nearest'});
  });
  el('close').addEventListener('click', () => picker.close());
  picker.addEventListener('click', e => {
    if (e.target !== picker) return;
    const r = picker.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) picker.close();
  });
  function use(key) {
    picker.close();
    el('why').setAttribute('aria-expanded', 'false');
    el('detail').hidden = true;
    choose(key);
  }
  el('any').addEventListener('click', () => use('any'));
  versions.addEventListener('click', e => {
    const b = e.target.closest('button[data-model]');
    if (b) use(b.dataset.model);
  });
  find.addEventListener('input', () => draw(getModel()));
  find.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      if (versions.querySelectorAll('button').length === 1) versions.querySelector('button').click();
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); versions.querySelector('button')?.focus(); }
  });
  el('why').addEventListener('click', () => {
    el('detail').hidden = !el('detail').hidden;
    el('why').setAttribute('aria-expanded', String(!el('detail').hidden));
  });
  el('alternate').addEventListener('click', () => choose(el('alternate').dataset.model));
}

// Editorial starting points for a task, not a translation of copy length to effort.
function effortHint(key, task) {
  const grade = ['fast', 'auto', 'deep'].indexOf(task.level);
  const m = models[key];
  let service, choices;
  if (key === 'sol-6.2' || key === 'astra-6.3') {
    service = 'ChatGPT';
    choices = key === 'sol-6.2' ? ['Instant', 'Medium', 'High'] : ['Light', 'Medium', 'Medium'];
  } else if (m.provider === 'Claude' && key !== 'haiku-4.5') {
    service = 'Claude';
    choices = ['Low', 'Medium', 'High'];
  } else if (m.family === 'Gemini 4') {
    service = 'Gemini';
    choices = ['低', '中', '高'];
  }
  if (!choices) return '';
  return '若 ' + service + ' 有這個選項，這題可先試 ' + choices[grade] + '。';
}

export function showModel(key, task) {
  const m = models[key];
  const prefix = m.provider === 'Google' ? 'Gemini ' : m.provider === 'DeepSeek' ? 'DeepSeek ' : '';
  el('model-name').textContent = prefix + m.name;
  el('advice').textContent = m.tip + effortHint(key, task);
  const other = m.family && visible.find(([id, alt]) =>
    id !== key && m.family === alt.family && m.provider === alt.provider);
  el('why').textContent = other ? '版本差在哪？' : m.provider ? '選用建議' : '怎麼選？';
  el('note').textContent = other ? m.note + '　換成 ' + other[1].name + ' 的寫法會怎麼改？' + other[1].tip : m.note || '不確定版號，就選「不限模型」。只想傳一句話先試精簡，核對資料用加查核。這裡只改提示詞，思考用量要在你使用的服務裡調整。';
  if (effortHint(key, task)) el('note').textContent += '　用量是本站按任務給的起點。切換上方寫法只會改文字，實際用量請在使用的服務裡選。';
  el('source').href = m.source || '#guide';
  el('source').textContent = m.source ? '官方說明' : '看選用範例';
  el('alternate').hidden = !other;
  if (other) {
    el('alternate').textContent = '換成 ' + other[1].name + ' 比較';
    el('alternate').dataset.model = other[0];
  }
}
