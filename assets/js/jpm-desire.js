(() => {
  const find=document.querySelector('.find'), query=document.querySelector('#query'), kind=document.querySelector('#scene-kind');
  const view=document.querySelector('#view');
  const chapters=[...document.querySelectorAll('.chapter')];
  const indexed=chapters.map(ch=>({ch,articles:[...ch.querySelectorAll('article')],title:ch.querySelector('b').textContent}));
  find.hidden=false;
  const filter=()=>{
    const word=query.value.trim(), type=kind.value;
    let count=0, total=0;
    for(const {ch,articles,title} of indexed){
      const numberOnly=/^第?\s*\d+\s*回?$/.test(word);
      const chapterMatch=!word || title.includes(word) || (numberOnly&&Number(word.match(/\d+/)[0])===Number(ch.id.slice(3))) || ch.querySelector('summary span').textContent.replaceAll(' ','')===word;
      let hits=0;
      for(const a of articles){
        const matchType=!type || (type==='0'?ch.dataset.count==='0':type===a.dataset.type);
        const matchView=!view.value || (view.value==='另有補畫'?a.querySelector('.added'):view.value===a.dataset.art);
        a.hidden=!matchView || !matchType || (!chapterMatch&&(numberOnly||(!a.textContent.includes(word)&&!ch.querySelector('.note').textContent.includes(word))));
        if(!a.hidden){
          hits++;
          if('親試迫'.includes(a.dataset.type))total++;
        }
      }
      ch.hidden=hits===0;
      if(hits)count++;
    }
    document.querySelector('#scene-result').textContent=count?'顯示 '+count+' 回，符合條件的條目中有 '+total+' 場計入統計。回目旁標示全回新計場數。':'沒有找到符合的章回。請試試別的字詞或重設條件。';
  };
  function clear(){kind.value='';query.value='';view.value='';filter()}
  const women = [...document.querySelectorAll('.portrait')];
  const picks = document.querySelectorAll('.pick a');
  const list = document.getElementById('list');
  const lookup = document.getElementById('lookup');
  function showWoman(woman) {
    for (const story of women) story.hidden = story !== woman;
    for (const a of picks) {
      if (a.hash === '#'+woman.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  }
  // Other pages link directly to specific chapters inside the folded index.
  function route() {
    const id = location.hash.slice(1);
    const target = document.getElementById(id) ||
      (!id && location.search.match(/[?&](chapter|kind|person|edition|difference-only|exclude)=/) ? lookup : null);
    const woman = target?.closest('.portrait');
    if (woman || !target) showWoman(woman || women[0]);
    if (!target) return;
    if (target.matches('.chapter')) {
      lookup.open = false;
      for (const chapter of chapters) chapter.open = chapter === target;
      query.value = id.slice(3);
      kind.value = view.value = '';
      filter();
    }
    if (target === lookup) list.open = false;
    for (let el = target; el; el = el.parentElement) {
      if (el.matches('details')) el.open = true;
    }
    requestAnimationFrame(() => {
      if (woman === target) woman.focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    });
  }
  query.oninput = kind.onchange = view.onchange = filter;
  document.querySelector('#scene-reset').onclick = () => {clear();query.focus()};
  for (const a of document.querySelectorAll('.numbers a')) a.onclick = () => {
    query.value = view.value = '';
    kind.value = a.dataset.type;
    filter();
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && a.hash === location.hash && !e.ctrlKey && !e.metaKey) route();
  });
  window.addEventListener('hashchange', route);
  showWoman(women[0]);
  filter();
  route();
})();
