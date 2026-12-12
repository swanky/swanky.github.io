(() => {
  const byId = id => document.getElementById(id);
  const lookup = byId('lookup');
  function init() {
    const records = JSON.parse(byId('records').textContent);
    const {text,study} = byId('lookup').dataset;
    const names = {詞:'詞話本', 崇:'崇禎本'};
    const kinds = {A:'明寫', B:'省敘', C:'試探或未遂', D:'追述等', E:'夢或故事', U:'存疑'};
    const filters = ['person','chapter','edition','kind'].map(byId);
    const [person,chapter,edition,kind] = filters;
    const skip = [byId('difference-only'),byId('exclude')];
    const isMain = r => r.k==='A' || r.k==='B';
    const normalize = s => s.replaceAll('敬濟','經濟').replaceAll('書童','書僮').replaceAll('蕙蓮','惠蓮');
    const url = (ed,n,p) => text+(ed==='崇'?'chongzhen/':'')+String(n).padStart(3,'0')+'/#p-'+String(n).padStart(3,'0')+'-'+String(p).padStart(4,'0');
    const volumes = Array.from({length:100}, (_,i) => {
      const n=i+1, all=records.filter(r=>r.n===n);
      const count=ed=>all.filter(r=>r.ed===ed && isMain(r)).length;
      return {n,all,different:count('詞')!==count('崇')};
    });
    function node(tag,str,cls) {
      const el=document.createElement(tag);
      if(str)el.textContent=str;
      if(cls)el.className=cls;
      return el;
    }
    function link(name,href) {
      const el=node('a',name);
      el.href=href;
      return el;
    }
    function entry(r) {
      const li=node('li'), label=node('b',r.k+'　'+(r.sub||kinds[r.k]));
      li.append(label,node('span',r.people));
      if(r.hint)li.append(node('p',r.hint));
      const source=node('div',null,'source');
      source.append(link('第 '+r.p+' 段',url(r.ed,r.n,r.p)));
      if(r.p!==r.q)source.append(link('至第 '+r.q+' 段',url(r.ed,r.n,r.q)));
      if(r.from)source.append(link('接第 '+r.from[0]+' 回第 '+r.from[1]+' 段',url(r.ed,...r.from)));
      li.append(source);
      return li;
    }
    let selected=[];
    const pressed = b => b.getAttribute('aria-pressed')==='true';
    const defaultKind='AB';
    function render(updateUrl=true) {
      const word=normalize(person.value.trim());
      const editions=edition.value?[edition.value]:Object.keys(names);
      selected=[];
      const rows=document.createDocumentFragment();
      for(const {n,all,different} of volumes){
        if(chapter.value && n!==Number(chapter.value))continue;
        if(pressed(skip[0]) && !different || pressed(skip[1]) && n>=53 && n<=57)continue;
        const matched=all.filter(r=>editions.includes(r.ed)
          && (kind.value==='all'||kind.value.includes(r.k))
          && (!word||normalize([r.people,r.hint,r.sub,kinds[r.k]].join(' ')).includes(word)));
        if(!matched.length && (word || !chapter.value && kind.value!=='AB' && kind.value!=='all'))continue;
        const details=node('details',null,'volume'), summary=node('summary');
        const comparison=node('div',null,'comparison');
        summary.append(node('b','第 '+n+' 回'));
        for(const ed of editions){
          const group=matched.filter(r=>r.ed===ed);
          selected.push(...group);
          const count=group.filter(isMain).length;
          const total=kind.value==='AB'?count+' 場':group.length+' 筆';
          summary.append(node('span',ed+' '+total));
          const section=node('section');
          section.append(node('h3',names[ed]+' · '+total));
          if(group.length){
            const list=node('ol');
            for(const r of group)list.append(entry(r));
            section.append(list);
          }else section.append(node('p','本回沒有符合條件的紀錄。'));
          comparison.append(section);
        }
        const controls=node('footer');
        controls.append(link('讀第 '+n+' 回細讀與漫畫',study+'#ch-'+n),link('回到篩選 ↑','#lookup'));
        details.append(summary,comparison,controls);
        details.open=Boolean(chapter.value)||pressed(skip[0]);
        rows.append(details);
      }
      byId('rows').replaceChildren(rows);
      const totals=editions.map(ed=>{
        const group=selected.filter(r=>r.ed===ed);
        return names[ed]+' '+group.length+' 筆，其中主線 '+group.filter(isMain).length+' 場';
      });
      byId('result').textContent=selected.length?totals.join('。')+'。':'查無符合的紀錄，請換字詞或重設條件。';
      byId('download').disabled=!selected.length;
      if(updateUrl){
        const page=new URL(location.href);
        for(const field of filters){
          const value=field.value;
          if(value && !(field===kind && value===defaultKind))page.searchParams.set(field.id,value);
          else page.searchParams.delete(field.id);
        }
        for(const b of skip){
          if(pressed(b))page.searchParams.set(b.id,'1');
          else page.searchParams.delete(b.id);
        }
        page.hash='lookup';
        history.replaceState(history.state,'',page);
      }
    }
    function restore(params){
      for(const field of filters){
        field.value=params.get(field.id)||'';
        if(!field.value)field.value=field===kind?defaultKind:'';
      }
      for(const b of skip)b.setAttribute('aria-pressed',String(params.get(b.id)==='1'));
    }
    for(const field of filters)field.addEventListener(field===person?'input':'change',()=>render());
    byId('reset').onclick=()=>{restore(new URLSearchParams());render();person.focus()};
    for(const button of skip)button.onclick=()=>{
      const on=!pressed(button);
      for(const b of skip)b.setAttribute('aria-pressed',String(b===button && on));
      chapter.value='';
      if(on && button===skip[0]){kind.value='all';edition.value='';person.value=''}
      render();
    };
    byId('download').onclick=()=>{
      const csv=[['版本','回次','類別','判讀','相關人物（含目擊或轉述者）','說明','計入主線','起段','末段','承接原段']];
      for(const r of selected)csv.push([names[r.ed],r.n,r.k,r.sub||kinds[r.k],r.people,r.hint||'',isMain(r)?1:0,
        url(r.ed,r.n,r.p),url(r.ed,r.n,r.q),r.from?url(r.ed,...r.from):'']);
      const data=csv.map(row=>row.map(field=>'"'+String(field).replaceAll('"','""')+'"').join(',')).join('\r\n');
      const href=URL.createObjectURL(new Blob(['\ufeff',data],{type:'text/csv;charset=utf-8'}));
      const a=link('下載',href);
      a.download='金瓶梅分版統計-'+selected.length+'筆.csv';
      a.click();
      setTimeout(()=>URL.revokeObjectURL(href),10000);
    };
    byId('actions').hidden=byId('filters').hidden=false;
    const readLocation=()=>{restore(new URLSearchParams(location.search));render(false)};
    window.addEventListener('popstate', () => {
      if (location.hash === '#lookup') readLocation();
    });
    readLocation();
  }
  // Build the two-edition tables only for readers who open the comparison.
  if (lookup.open) init();
  else lookup.addEventListener('toggle', function onOpen() {
    if (!lookup.open) return;
    lookup.removeEventListener('toggle', onOpen);
    init();
  });
})();
