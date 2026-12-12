// Illustrated reading follows the order of the selected transcription.
// These vignettes are editorial ornaments, never evidence of a particular event.
const scenes=[
  ['雙影','交頸鴛鴦|鴛鴦戲水|並頭鸞鳳|鴛衾|鴛枕|鴛鴦帳|鸞鳳|鴛鴦'],
  ['垂簾','雲雨|巫山|共枕|同歡|春宵|銷魂|風月|偷情|同心結|私情|歡娛|交歡|枕邊|羅帳|衾枕|枕上|繡床|繡榻|香肌|春情|同床|金釵|解衣|解帶|床上|偎依|相偎|摟在|摟著|親嘴|羅襪|繡鞋|羅裙|玉體|溫存|相思|纏綿|合歡|芳心|春心'],
  ['殘燈','靈柩|棺|喪|出殯|紙錢|陰司|魂魄|亡魂|身故|病故|忌日|斷氣|嗚呼'],
  ['開卷','^(詞曰|詩曰|又曰|又|詩云|詞云|有詩|詩云|有詞|詩為證|詞為證|古人云|正是|話說|且說|且説|看官)|分解|下[回囬]|後[回囬]|書中|有詩為證|為證|有詩云'],
  ['梵鐘','佛|菩薩|高功|法師|超度|禪|道士|僧|和尚|寺院|地獄|報應|因果|輪迴|修行|修道|神明|天理|善惡|罪孽|陰功|神仙|天堂|齋戒'],
  ['孤衾','相思|愁|淚|孤眠|獨眠|別恨|薄倖|負心|冷落|傷心|寂寞|孤單|離別|孤枕|獨宿|夢回|夢[裏裡中]|斷腸|悲|誰憐|可憐|思量|牽掛|惆悵|相憶|想念|不見君|怨|腸斷'],
  ['絃歌','^〔|琵琶|箏|笙|彈唱|吹簫|笛|絃|弦|琴|曲兒|唱|管絃|歌舞|絲竹|歌聲'],
  ['妝臺','鏡|鬢|梳|胭脂|眉|脂粉|妝|髻|朱顏|首飾|容貌|花容|粉面|美人|佳人|美貌|紅顏|嬌姿|妖嬈|腰肢|香腮|羅衣|裙|綾|繡|綉|襖|珠翠|衣袖'],
  ['連理','恩愛|夫妻|婚|姻|嫁|娶|情人|兩情|歡喜冤家|佳偶|眷屬|有情|多情|情深|情濃|相逢|風流|郎君|才子|佳期|歡娛|情意|恩情|情愛|春心|戀|眷戀|香閨|兩心|同心|相伴|同宿|相會|情郎|情緣|相悅'],
  ['行舟','舟|船|河上|漁|渡口|江上|江南|泊|湖|碼頭'],
  ['雪窗','下雪|落雪|大雪|積雪|風雪|雪花|嚴冬'],
  ['雁書','寄書|信件|音信|書信|回帖|書帖|家書|回信|寫信|柬帖|書札|題詩|書簡|寫字|書房|筆墨'],
  ['燈市','元宵|花燈|上元|燈節|燈市|燈籠|燈火|煙火|煙花'],
  ['杯盞','酒|茶|盃|杯|筵|宴|席上|醉|斟'],
  ['花枝','梅花|桃花|牡丹|海棠|桃李|春風|花園|芍藥|花開|花落|杏花|薔薇|桂花|荷花|春色'],
  ['雨巷','下雨|微雨|細雨|雨水|風雨|雨聲|陣雨|大雨'],
  ['市井','錢|銀|金子|銀兩|商|買|賣|生意|財|富貴|家業|家產|貧|貴賤|榮華|田地|鋪|債|店家|生理|貨物|貪財'],
  ['庭院','門|家中|房中|廳|官府|衙|府|門首|官人|宅|院|庭|牆|廊|窗|樓|園|閣|堂|臺|亭|街|京師|城中|天子|朝廷|官員|夫人|大娘|嫂子|小廝|大人|丫頭|娘子|爹|媽媽|眾人|兄弟|老爺|太太|奶奶|婆子|主子'],
  ['關山','出門|街|馬上|上路|趕路|進京|出城|行路|路上|千里|山頭|山中|行人'],
  ['月色','夜|夕|月明|明月|月光|黃昏|更深|月兒|月色|月影|天明|三更']
].map(([name,words])=>[name,new RegExp(words)]);
export function motif(text){
  const query=text.trim();
  // Avoid suggesting mutual affection in passages about coercion.
  if(/不由分說|強[姦奸暴逼迫拉]|強要|不肯放手|呼救|喊救|叫救人|掙[扎挫]|哀告|求饒|討饒|捆綁|綁縛|按倒|威逼|逼迫|打死|不敢哭|攔不住|不肯依|再不可這般/.test(query))return '庭院';
  const matched=scenes.find(([,pattern])=>pattern.test(query));
  if(matched)return matched[0];
  if(/墳|塚|墓|塟|葬|黃泉|九泉|身亡|死去|亡者|祭奠/.test(query))return '殘燈';
  if(/曉風|殘更|燈前|孤燈|明燈|銀燈|星斗|晚霞|斜陽|夕陽|日暮|更闌|清宵|殘月/.test(query))return '月色';
  if(/書柬|箋|尺素|魚書|回書|家信|書函|封書|書帖|寄信|筆硯|書案|詩稿/.test(query))return '雁書';
  if(/落紅|紅杏|花心|芳草|落英|落花|飛花|春花|百花|百卉|花香|花枝|花[間前下]|殘花|梨花|柳絮|楊柳|垂楊|綠柳|柳枝|桃紅|柳綠|東風|春光|春來/.test(query))return '花枝';
  if(/歸途|征途|長路|長安|歸路|客路|長亭|旅人|天涯|歸程|山路|山[巔峯峰腰]|景陽[岡崗]|行旅|古道|征塵|關山/.test(query))return '關山';
  if(/鼓樂|笙簫|鼓吹|鼓板|簫聲|箜篌|響板|歌喉|清歌|歌兒|舞袖|歌一曲|一曲|絃索/.test(query))return '絃歌';
  if(/古[語詩]|常言|俗[語話]|有道是|古來|自古|從古|古今|古人|詩人|詩中|詞中|詞兒|為記|為憑|為誌|休說|且聽|但見|怎見得|試看|看他|不題[。！]?$/.test(query))return '開卷';
  return '遠岫';
}
const colors={
  開卷:['#281b1b','#af724b','#ffdda2'],梵鐘:['#122638','#826880','#ffc874'],
  孤衾:['#130f2a','#624565','#ffddbb'],絃歌:['#35132b','#c05148','#ffe1a8'],
  妝臺:['#431f24','#da8b78','#ffeab7'],連理:['#4b0f20','#b64131','#ffda80'],
  市井:['#241715','#916549','#ebba67'],庭院:['#13212a','#6c9789','#ffdc96'],
  雙影:['#36182a','#ce7265','#ffc588'],垂簾:['#280e1b','#b73332','#ffb454'],殘燈:['#121927','#4b5561','#fbda96'],
  行舟:['#132e40','#649ca4','#ffdaa8'],雪窗:['#31425d','#8caab4','#ffffdb'],雁書:['#482b27','#ca916b','#ffe4ac'],
  燈市:['#170f28','#ad3443','#ffc061'],杯盞:['#332019','#9e583c','#ffd997'],花枝:['#334341','#db9186','#fff1c2'],
  雨巷:['#18273a','#506f80','#f9cf98'],關山:['#453433','#c38456','#ffe3ab'],月色:['#101b31','#416080','#ffedb8'],遠岫:['#243f3b','#87a097','#ffedc1']
};
// No text or IDs from the document are interpolated into markup.
export function painting(name,seed){
  const [ink,sky,gold]=colors[name];
  let h=17;
  for(const c of seed)h=(Math.imul(h,31)+c.codePointAt(0))>>>0;
  const random=()=>((h=(Math.imul(1664525,h)+1013904223)>>>0)/4294967296);
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const sun=200+Math.floor(random()*320),y=57+Math.floor(random()*42);
  const dark='#140f18',red='#b54235';
  const tool=(transform,body)=>`<g transform="${transform}">${body}</g>`;
  const line=(d,s=gold,w=1)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
  const shape=(d,f=ink)=>`<path d="${d}" fill="${f}"/>`;
  const oval=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`;
  const branch=()=>shape('M0 15Q80 50 162 46L238 17 184 46 250 36 160 52 120 52 180 95 93 52 0 30Z')+
    repeat(28,()=>{const x=random()*232;return tool('translate('+x+' '+(17+Math.sin(x/95)*31+random()*26)+')',repeat(5,i=>tool('rotate('+i*72+')',oval(0,4,3,5,random()>.5?'#f6c4ad':'#db6052')))+oval(0,0,2,2,gold))});
  const waves=repeat(52,()=>{const x=random()*700;return line('M'+x+' '+(164+random()*83)+'h'+(6+random()*60),gold,.7)});
  const mountain=repeat(3,i=>`<g opacity="${.34+i*.19}">`+shape('M0 '+(102+i*24)+repeat(10,j=>' L'+((j+1)*72)+' '+(56+random()*66+i*29))+'V260H0Z')+'</g>');
  const windowFrame=repeat(2,i=>tool('translate('+(i?645:0)+' 0)',shape('M0 0H75V260H0Z',dark)+repeat(4,k=>line('M7 '+(6+63*k)+'h60v52h-60z m9 10h42v32h-42z',sky,2))));
  const lamp=shape('M-45 0H45Q42 12 16 14L9 41H25V46H-25V41H-9L-16 14Q-42 12-45 0Z',dark)+oval(0,-1,45,6,gold)+shape('M0 -5Q-21 -22 4 -52Q1 -35 9 -25Q15 -8 0 -5Z',gold)+oval(0,-13,4,10,'#fff9d1');
  const duck=shape('M-60 -22Q-17 -15 6 -13Q15 -46 27 -43Q44 -42 41 -29L55 -26 40 -23Q42 9 -4 7Q-36 6 -60 -22Z',dark)+line('M-48 -16Q-2 17 20 -16Q8 -29 17 -36',gold,2)+oval(32,-35,2,2,gold)+line('M-65 9h123m-94 6h82');
  const drape=tool('translate(0 0)',shape('M0 0H280Q175 78 86 148L131 260H0Z','#621627')+repeat(10,i=>line('M'+(30+i*24)+' 0Q'+(i*18)+' 88 73 145L'+(12*i)+' 260',i%2?red:'#9c3740',4))+line('M18 136Q43 157 93 146Q117 171 88 227',gold,4)+oval(92,147,9,6,gold));
  const table=shape('M0 199H720V260H0Z',dark)+line('M0 201H720');
  const cup=oval(0,1,56,5,sky)+shape('M-44 -38H44Q39 -11 13 -8V0H-13V-8Q-39 -16 -44 -38Z',gold)+oval(0,-38,44,7,'#fff1cc')+oval(0,-37,38,4,ink)+line('M-31 -24Q0 -7 31 -24',sky,2);
  const lantern=shape('M-12 -32H12V34H-12Z',ink)+oval(0,0,27,27,red)+oval(0,0,20,27,'#eb633b')+oval(0,0,10,27,gold)+line('M0 -33V-190M0 34v27',gold,2);
  let detail='';
  switch(name){
    case '開卷':detail=table+tool('translate(172 165) scale(.8)',lamp)+tool('translate(374 187) rotate(-4)',
      shape('M-130 -28Q-76 -53 0 -27Q71 -53 130 -28V32Q51 9 0 35Q-71 9 -130 32Z',gold)+
      repeat(16,i=>line('M'+(i*15-114)+' -20v36',i===8?red:sky,1.5))+shape('M8 -26H17V48L12 42L8 48Z',red));break;
    case '梵鐘':detail=windowFrame+tool('translate(367 20)',line('M0 -20V30',dark,7)+oval(0,30,12,15,dark)+
      shape('M-80 148Q-52 124 -53 85Q-56 33 0 33Q56 33 53 85Q52 124 80 148Q0 178 -80 148Z',dark)+
      line('M-48 69Q0 83 48 69M-51 112Q0 127 51 112M-60 141Q0 160 60 141',gold,3)+repeat(9,i=>oval(i*10-40,94,2,3,gold)));break;
    case '孤衾':detail=windowFrame+table+drape+tool('translate(372 198)',shape('M-88 -23Q-20 -36 44 -17L75 14Q36 3 -83 19Z',sky)+line('M-83 -15Q-22 -31 38 -12L59 8',gold,2))+tool('translate(548 164) scale(.64)',lamp);break;
    case '絃歌':detail=branch()+tool('translate(352 176) rotate(31)',shape('M-9 -140H9L14 -76C16 -34 63 -37 60 4C56 72 -59 72 -60 4C-63 -37 -16 -34 -14 -76Z',dark)+
      line('M-21 16H21M-23 -119H23M-23 -108H23',gold,4)+repeat(4,i=>line('M'+(i*4-6)+' -128V16',gold)));break;
    case '妝臺':detail=table+branch()+tool('translate(389 106)',shape('M-58 96H58L10 63H-10Z',dark)+oval(0,0,74,74,dark)+oval(0,0,67,67,gold)+oval(0,0,63,63,sky)+line('M-43 26L27 -47M-28 28L18 -24',gold,3))+tool('translate(256 205)',oval(0,0,36,10,red)+oval(0,-6,33,7,gold)+oval(0,-7,27,5,red));break;
    case '連理':detail=table+branch()+tool('translate(720 0) scale(-1 1)',branch())+repeat(2,i=>tool('translate('+(303+i*114)+' 101)',shape('M-14 0H14V92H-14Z',red)+shape('M-32 92H32V104H-32Z',dark)+shape('M0 0Q-20 -8 3 -42Q17 -10 0 0Z',gold)+line('M-8 6V56',gold,2)));break;
    case '市井':detail=table+tool('translate(360 192) rotate(-8)',shape('M-161 -46H161V46H-161Z',dark)+repeat(13,i=>tool('translate('+(i*24-144)+' 0)',line('M0 -39V39',gold,2)+repeat(5,j=>oval(0,j*12-29+(j>1?9:0),10,5,j===0?red:sky))))+line('M-156 -8H156',gold,3));break;
    case '庭院':detail=windowFrame+shape('M0 151H720V260H0Z',dark)+shape('M174 110Q319 107 360 35Q421 114 546 110L519 132H201Z',dark)+shape('M245 125H475V158H245Z',gold)+repeat(8,i=>line('M'+(250+31*i)+' 120v39',dark,9))+tool('translate(105 51)',lantern);break;
    case '雙影': detail=branch()+tool('translate(294 195)',duck)+tool('translate(408 200) scale(-.92 .92)',duck);break;
    case '垂簾':detail=table+drape+tool('translate(720 0) scale(-1 1)',drape)+tool('translate(458 146)',lamp)+tool('translate(246 214) rotate(-5)',line('M0 0h139',gold,3)+oval(0,0,15,5,gold)+line('M0 0q8 29 63 9',gold,2)+oval(65,9,4,4,'#ed6552'));break;
    case '殘燈':detail=table+tool('translate(360 153)',lamp)+windowFrame;break;
    case '杯盞':detail=table+tool('translate(285 196)',cup)+tool('translate(426 206)',cup)+branch();break;
    case '燈市':detail=line('M0 24Q360 130 720 24')+repeat(7,i=>tool('translate('+(60+100*i)+' '+(91+Math.sin(i*.52)*44)+') scale('+(.62+random()*.52)+')',lantern));break;
    case '雁書':detail=table+tool('translate(227 159) rotate(6)',shape('M0 0H224V62H0Z',gold)+line('M0 0L112 42 224 0M0 62L70 27M224 62L154 27',ink)+oval(112,42,11,11,red))+branch();break;
    case '花枝':detail=branch()+tool('translate(720 46) scale(-1.55 1.55)',branch());break;
    case '行舟':detail=tool('translate(352 193)',shape('M-113 -18Q0 -1 107 -16L83 3H-83ZM-50 -11Q-30 -72 38 -46L62 -12Z',dark)+line('M-48 -13Q-30 -72 38 -46L62 -12M82 -22L135 11',gold,2));break;
    case '雪窗':case '雨巷':detail=repeat(98,()=>{const x=random()*720,y=random()*230;return name==='雪窗'?oval(x,y,2,2,'#f6faf6'):line('M'+x+' '+y+'l-5 14','#c4e0e2',.8)})+windowFrame;break;
    case '月色':detail=windowFrame+tool('translate(148 51)',lantern);break;
    default:detail=repeat(7,i=>line('M'+(130+i*37)+' '+(30+random()*55)+'q12 -2 16 6q5 -10 18 -10',dark,2));
  }
  return `<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="s" x2="0%" y2="100%"><stop stop-color="${ink}"/><stop offset=".68" stop-color="${sky}"/><stop offset="1" stop-color="${ink}"/></linearGradient><radialGradient id="g"><stop stop-color="${gold}" stop-opacity=".7"/><stop offset="1" stop-color="${gold}" stop-opacity="0"/></radialGradient></defs><path fill="url(#s)" d="M0 0H720V260H0Z"/>${oval(sun,y,146,146,'url(#g)')}${oval(sun,y,36,36,gold)}${mountain}<g opacity=".36">${waves}</g>${detail}</svg>`;
}
