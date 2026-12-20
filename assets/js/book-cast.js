(() => {
  const tools = document.querySelector('.cast-tools');
  const query = tools.querySelector('input');
  const chapter = tools.querySelector('select');
  const list = document.querySelector('.cast-directory');
  const links = document.querySelector('.cast-chapter-links');
  const people = [...list.querySelectorAll('.cast-person')].map(card => ({
    card,
    scenes: [...card.querySelectorAll('[data-chapter]')],
    details: card.querySelector('details'),
    wasOpen: card.querySelector('details')?.open
  }));
  const normalize = text => text.trim().replaceAll('儿', '兒').replaceAll('云', '雲').replaceAll('凤', '鳳').replaceAll('贾', '賈');
  let filtering = false;

  function filter() {
    const term = normalize(query.value);
    const current = chapter.value;
    list.classList.toggle('by-chapter', !!current);
    list.classList.toggle('querying', !!term);
    links.hidden = !current;
    for (const a of links.querySelectorAll('a')) a.hidden = a.dataset.number !== current;
    const exact = term && people.some(({card}) => normalize(card.dataset.names).split('、').includes(term));
    let count = 0;
    const ordered = [];
    for (const person of people) {
      const {card, scenes, details} = person;
      const nameMatch = normalize(card.dataset.names).includes(term);
      const identity = card.querySelector('.cast-copy p')?.textContent || '';
      const related = nameMatch || (!exact && normalize(identity).includes(term));
      let frame;
      for (const scene of scenes) {
        scene.hidden = (!!current && scene.dataset.chapter !== current) ||
          (!related && (exact || !normalize(scene.querySelector('p').textContent).includes(term)));
        if (!scene.hidden) frame ??= scene.dataset.frame;
      }
      const thumbnail = card.querySelector('.cast-thumbnail');
      if (thumbnail && scenes.length > 1 && frame) {
        const chosen = scenes.find(scene => !scene.hidden);
        const img = thumbnail.querySelector('img');
        thumbnail.href = chosen.querySelector('.scene-link').href;
        if (img.getAttribute('src') !== chosen.dataset.image) img.src = chosen.dataset.image;
      }
      card.hidden = !frame && (!!current || !related);
      if (!card.hidden) count++;
      if (details) {
        if (!filtering && (current || term)) person.wasOpen = details.open;
        details.hidden = !frame;
        details.open = (current || term) ? !!frame : person.wasOpen;
      }
      ordered.push({card, frame});
    }
    // 回目內依畫格編號排列，讓鍵盤焦點與畫面次序一致。
    if (current) ordered.sort((a,b) => (a.frame || '~').localeCompare(b.frame || '~', 'en', {numeric:true}));
    if (current || list.dataset.chapter) list.append(...ordered.map(x => x.card));
    const divider = document.getElementById('comic-cast');
    const firstExtra = list.querySelector('.cast-person:not(.cast-profile)');
    if (!current && firstExtra) list.insertBefore(divider, firstExtra);
    divider.hidden = !!current || !list.querySelector('.cast-person:not(.cast-profile):not([hidden])');
    const title = document.getElementById('profiles');
    title.textContent = current ? '按選景順序' : '人物側寫';
    title.hidden = current ? !count : !list.querySelector('.cast-profile:not([hidden])');
    list.dataset.chapter = current;
    filtering = !!(current || term);
    tools.querySelector('[role=status]').textContent = count ? count + ' 筆人物資料'
      : current ? '本回選景無符合人物，可改查全部回目。' : '查無結果，試試姓名、別稱或情節。';
  }
  function reset() {
    chapter.value = query.value = '';
    filter();
  }
  query.addEventListener('input', filter);
  chapter.addEventListener('change', filter);
  tools.querySelector('button').addEventListener('click', () => {
    reset();
    query.focus();
  });
  links.querySelector('button').addEventListener('click', () => {
    chapter.value = '';
    filter();
  });
  for (const link of document.querySelectorAll('.cast-heading a[href^="#"], .cast-map a, .profile-link')) {
    link.addEventListener('click', reset);
  }
  function revealTarget() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (target?.matches('.cast-person[hidden]')) {
      reset();
      target.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', revealTarget);
  window.addEventListener('pageshow', () => { filter(); revealTarget(); });
  document.querySelector('.cast-shortcut').hidden = false;
  tools.hidden = false;
  filter();
})();
