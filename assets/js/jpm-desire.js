(() => {
  const find=document.querySelector('.find'), query=document.querySelector('#query'), kind=document.querySelector('#kind');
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
    document.querySelector('#result').textContent=count?'顯示 '+count+' 回，符合條件的條目中有 '+total+' 場計入統計。回目旁標示全回新計場數。':'沒有找到符合的章回。請試試別的字詞或重設條件。';
  };
  function clear(){kind.value='';query.value='';view.value='';filter()}
  function route(){
    const ch=chapters.find(c=>'#'+c.id===location.hash);
    if(ch){clear();ch.open=true;ch.scrollIntoView()}
  }
  query.oninput=kind.onchange=view.onchange=filter;
  document.querySelector('#reset').onclick=()=>{clear();query.focus()};
  for(const a of document.querySelectorAll('.numbers a'))a.onclick=()=>{query.value='';view.value='';kind.value=a.dataset.type;filter()};
  for(const ch of chapters){
    ch.querySelector('footer a[href^="#ch-"]').onclick=()=>{clear();ch.open=true};
  }
  window.addEventListener('hashchange',route);
  filter();route();
})();
