// The unenhanced page keeps the quotations, all readings and all sources.
export function answerFor(choice) {
  if (choice === '乙') return '你找到了。乙寫失手，沒有寫風。';
  if (choice === '略過') return '乙沒寫風。對照三段，看看換一條線索，答案怎麼變。';
  return '你選的' + choice + '有一陣風。沒有寫風的是乙。';
}

function bindChoices(group, key, start, onChange) {
  const buttons = [...group.querySelectorAll('button[data-' + key + ']')];
  function select(value) {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset[key] === value)));
    onChange(value);
  }
  for (const button of buttons) {
    button.addEventListener('click', () => select(button.dataset[key]));
  }
  select(start);
  group.hidden = false;
  return select;
}

function initGuess(scene) {
  const guesses = scene.querySelector('[data-rf-guess]');
  const focus = scene.querySelector('[data-rf-focus]');
  const status = scene.querySelector('.rf-result');
  const passages = [...scene.querySelectorAll('[data-reading]')];
  const setLayer = bindChoices(focus, 'layer', 'cause', value => {
    scene.dataset.layer = value;
    passages.forEach(p => { p.hidden = p.dataset.reading !== value; });
  });
  function start() {
    scene.classList.add('rf-masked');
    guesses.hidden = false;
    status.hidden = true;
    status.textContent = '';
    setLayer('cause');
  }
  function position(target) {
    target.focus({ preventScroll: true });
    if (scene.getBoundingClientRect().top < 0) scene.scrollIntoView({ block: 'start' });
  }
  guesses.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    scene.classList.remove('rf-masked');
    guesses.hidden = true;
    status.hidden = false;
    status.textContent = answerFor(b.dataset.pick);
    position(status);
  }));
  focus.querySelector('[data-rf-again]').addEventListener('click', () => {
    start();
    position(guesses.querySelector('button'));
  });
  start();
}

function initScenes(root) {
  initGuess(root.querySelector('.rf-scene'));
  const shots = root.querySelector('.rf-shots');
  bindChoices(shots.querySelector('[data-rf-shots]'), 'cut', 'man', value => {
    shots.querySelectorAll('[data-take]').forEach(p => { p.hidden = p.dataset.take !== value; });
  });
  const voices = root.querySelector('.rf-voices');
  bindChoices(voices.querySelector('[data-rf-voices]'), 'mode', 'page', value => {
    const room = value === 'room';
    voices.querySelector('[data-inner]').hidden = room;
    voices.querySelector('[data-silence]').hidden = !room;
    voices.querySelector('[data-answer]').hidden = !room;
  });
}

if (typeof document !== 'undefined') {
  const root = document.querySelector('.work-reader');
  if (root?.querySelector('.rf-scene')) initScenes(root);
}
