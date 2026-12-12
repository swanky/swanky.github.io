// Story stops were checked against the named panels. Names and brief
// introductions follow _data/jinpingmei_characters.yml and the comic cast page.
// Keep these explicit. A name in the narration need not be a visible character.
export const cast = [
  { name:'武松', slug:'wusong', intro:'武大的弟弟，從小練就一身力氣。', stops:['1-4-1','1-6-1','1-8-1','9-13-1','10-18-1'] },
  { name:'武大', slug:'wuzhi', intro:'本名武植，挑著炊餅沿街叫賣。', stops:['1-4-1','1-14-1','4-19-1','9-18-1'] },
  { name:'潘金蓮', slug:'panjinlian', aliases:['金蓮'], intro:'潘裁的女兒，自小學彈唱。', photos:true, stops:['1-16-1','2-14-2','24-5-1','64-13-1','75-7-2','83-31-1','85-30-1','87-18-2'] },
  { name:'王婆', slug:'wangpo', intro:'武大家隔壁開茶坊的婆婆，也替人做媒。', stops:['1-27-1','3-2-1','4-11-1','9-14-1','86-22-1','87-19-2'] },
  { name:'西門慶', slug:'ximenqing', intro:'清河縣的富商，人稱西門大官人。', stops:['2-14-2','3-1-2','42-1-1','64-37-1','71-21-2','77-15-1','79-16-2'] },
  { name:'孟玉樓', slug:'mengyulou', aliases:['孟三姐','玉樓'], intro:'布商的遺孀，會彈月琴。', photos:true, stops:['7-28-1','30-18-1','63-48-2'] },
  { name:'龐春梅', slug:'chunmei', aliases:['春梅'], intro:'在潘金蓮身邊服侍的丫鬟。', photos:true, stops:['9-4-2','28-25-1','63-44-1','73-41-2','83-20-1','89-16-1'] },
  { name:'吳月娘', slug:'wuyueniang', aliases:['月娘'], intro:'吳千戶的女兒，西門家的主母。', photos:true, stops:['9-7-1','43-15-1','64-17-1','65-35-1','79-24-1','85-11-1'] },
  { name:'李嬌兒', slug:'lijiaoer', aliases:['嬌兒'], intro:'西門家的二娘，李桂姐的姑媽。', photos:true, stops:['9-8-1','11-25-1','26-27-1','44-19-1','50-27-1','62-24-1','79-30-1'] },
  { name:'孫雪娥', slug:'sunxuee', aliases:['雪娥'], intro:'西門家的四娘，掌管廚房。', photos:true, stops:['9-8-1','11-1-2','90-12-1'] },
  { name:'李瓶兒', slug:'lipinger', aliases:['瓶兒'], intro:'與花子虛住在西門家隔壁。', photos:true, stops:['10-22-1','13-3-1','41-17-1','64-35-2','71-21-1'] },
  { name:'花子虛', slug:'huazixu', intro:'花太監的侄兒，李瓶兒的丈夫。', stops:['10-24-1','10-25-1','13-16-1','14-8-1','14-16-2','60-6-1'] },
  { name:'應伯爵', slug:'yingbojue', intro:'應員外的兒子，常在富家子弟的酒席上作陪。', stops:['11-18-2','52-12-1','64-33-1','87-1-2'] },
  { name:'周秀', slug:'zhouxiu', aliases:['周守備'], intro:'清河帥府的守備，書中也稱周守備。', stops:['17-2-1','58-16-1'] },
  { name:'陳經濟', slug:'chenjingji', aliases:['經濟'], intro:'西門慶的女婿，幫忙照看鋪面與帳務。', stops:['17-6-1','33-2-1','39-18-2','51-48-2','55-27-2','64-34-2','83-3-1','86-19-2','88-17-2','93-6-2'] },
  { name:'宋惠蓮', slug:'songhuilian', aliases:['惠蓮','蕙蓮'], intro:'來旺的妻子，也寫作蕙蓮。', photos:true, stops:['22-4-1','23-3-1','24-25-1'] },
  { name:'王六兒', slug:'wangliuer', intro:'韓道國的妻子，韓愛姐的母親。', photos:true, stops:['37-3-2','37-14-2','42-9-1','47-18-1','50-7-1','61-9-1'] }
];

export const highlights = ['1-8-1','2-14-2','3-2-1','7-28-1','9-18-1','11-7-1','13-3-1','22-4-1','28-25-1','29-9-1','41-17-1','52-12-1'];
export const place = ({n,page,panel=1}) => [n,page,panel].join('-');

export function buildPanels(chapters) {
  const panels = new Map();
  panels.legacy = new Map();
  for (const [chapter,book] of Object.entries(chapters)) {
    const n = Number(chapter);
    book.pages.forEach((sheet,i) => sheet.panels.forEach((frame,j) => {
      const item = { id:frame.id, legacyPanel:frame.legacyPanel, n, page:i+1, panel:j+1, image:frame.image, text:frame.text || '',
        alt:frame.alt || '', chongzhen:frame.sources?.chongzhen?.[0], source:frame.sources?.wanli?.[0] || frame.source || sheet.source };
      panels.set(place(item), item);
      if(frame.legacyPanel)panels.legacy.set(place({...item,panel:frame.legacyPanel}),item);
    }));
  }
  return panels;
}

export function inStory(item, person) {
  if (person.stops.includes(place(item))) return true;
  const names = [person.name,...(person.aliases || [])];
  return item.text.split('\n').some(line => {
    const voice = line.trim().match(/^([^：:「『]+)[：:]\s*[「『]/);
    return voice && names.includes(voice[1]);
  });
}

export function seen(item, {finished, bookmarks}) {
  const mark = bookmarks.get(item.n);
  return finished.has(item.n) || !!mark && (item.page < mark.page ||
    item.page === mark.page && item.panel <= (mark.panel || 1));
}

export function search(items, phrase, field) {
  const needle = phrase.trim();
  if (!needle) return [];
  return items.filter(item => (field !== 'alt' && item.text.includes(needle)) ||
    (field !== 'text' && item.alt.includes(needle)));
}

// Rebuild the image path from the local index. Imported files never supply URLs,
// storage keys, or captions. Reject the whole file before changing any records.
export function findPanel(mark, panels, byId) {
  if(mark.id) return byId.get(mark.id);
  const key=place(mark);
  return panels.legacy?.get(key) || panels.get(key);
}
export function readBackup(data, panels) {
  const byId = new Map(Array.from(panels.values(),item=>[item.id,item]));
  const lookup = mark => {
    if (!Number.isInteger(mark?.n) || !Number.isInteger(mark.page) ||
        !Number.isInteger(mark.panel ?? 1)) throw Error('Invalid coordinates');
    const item = findPanel(mark,panels,byId);
    if (!item || item.n !== mark.n) throw Error('Unknown panel');
    return { n:item.n, page:item.page, panel:item.panel, ...(mark.id || item.legacyPanel ? {id:item.id} : {}) };
  };
  if (data?.format !== 'swanky.comic.backup.v1' || !Array.isArray(data.bookmarks) ||
      !Array.isArray(data.favorites) || !Array.isArray(data.finished)) throw Error('Invalid backup');
  return {
    latest:data.latest ? lookup(data.latest) : null,
    bookmarks:data.bookmarks.map(m => ({
      ...lookup(m), paged:m.paged === true, large:m.large === true,
      updatedAt:Number.isSafeInteger(m.updatedAt) ? m.updatedAt : 0
    })),
    favorites:data.favorites.map(m => {
      const mark = lookup(m);
      return {...mark, image:panels.get(place(mark)).image};
    }),
    finished:data.finished.map(n => lookup({n,page:1}).n)
  };
}
