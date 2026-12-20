// Separate transcription anchors. A null entry means no matching passage was verified.
const plates = {
  8: [1, null, "失伴", "孤鴛浮在窗外空池"],
  13: [21, 16, "燈影", "紗帳映出相倚的雙影"],
  17: [22, 22, "懶妝", "女子在妝臺前托腮出神"],
  19: [20, 24, "舊語", "繡枕上只剩一道凹痕"],
  20: [38, 26, "天明", "晨光落在並排的雙枕"],
  27: [39, 33, "暮霞", "宴散後的酒杯映著晚霞"],
  28: [6, 5, "金盃", "兩隻金盃靠在一處"],
  29: [48, 35, "翠幃", "翠幃被風吹起，女子托腮望向雨中的荷池"],
  43: [23, null, "塵絃", "落塵的琴絃和未繡完的花枝"],
  44: [37, null, "低語", "女子靠在男子耳邊低語"],
  46: [10, null, "芰荷", "荷葉下兩隻鴛鴦交頸"],
  51: [1, 2, "鸞鏡", "鏡中人托腮未眠"],
  66: [4, null, "遺錦", "月光照著鴛鴦錦"],
  73: [64, null, "空衾", "繡被空留在榻上"],
  79: [34, 29, "燈盡", "燈前，女子守著疲憊伏案的男子"],
  82: [25, 20, "相偎", "席枕旁相偎的兩道剪影"],
  86: [7, 6, "水影", "水中雙鴛與天邊鸞鳳相映"],
  89: [32, 21, "鳳釵", "髮間鳳釵斜垂，珠環映著紅襖"],
  91: [22, 24, "巫山", "巫山煙雨裡一對紅燭並燃"],
  93: [42, 31, "酒濃", "酒盞旁兩道身影相依"],
  96: [17, 17, "別愁", "女子眼角帶淚，手裡捏著絲帕"],
  98: [19, 18, "春羅", "春羅與一雙繡鞋"],
};
// The supplements can share a chapter, but each edition has its own paragraph.
const supplements = [
  [12,14,12,'pin-12','散席','坐斷的椅子前放大了桂姐失去的金針。'],
  [27,26,24,'vine-1','邀約','葡萄架下，金蓮與西門慶相視而笑。',
    {after:'jpm-027-0034',caption:'投壺時，兩人還笑得出來。'}],
  [27,36,31,'vine-2','拒絕','金蓮皺眉抬眼。圖中把她開口與隨後披衣合在一起。',
    {after:'jpm-027-0038',caption:'金蓮說完，西門慶連忙替她披上衣裳。'}],
  [54,null,16,'jinchuan-54','挨打之後','金釧兒揉著頭看向一旁。淚光和瘀紅是畫者的想像。'],
  [54,23,17,'garden-54','隔籬與折枝','左邊畫詞話本的籬笆和草，右邊畫崇禎本的花枝。'],
  [54,null,18,'silk-54','白絹','窗邊，金蓮回頭示意敬濟噤聲。'],
  [71,31,16,'study-71','地鋪','書房的桌旁鋪著被褥，後方大床的帳子緊閉。'],
  [97,16,14,'rain-97','催人','從書房望向花亭，雨點落在石徑上。'],
];

// Paragraph order and position in the comic are independent. Only the two
// insets already present in the comic have an explicit "after" frame.
const byEdition = new Map();
for (const [column, edition] of ['wanli', 'chongzhen'].entries()) {
  const entries = [];
  function add(chapter, paragraph, file, title, alt, supplement, inset) {
    if (paragraph == null) return;
    const serial = String(chapter).padStart(3, '0');
    const id = 'p-' + serial + '-' + String(paragraph).padStart(4, '0');
    entries.push({id, file:'verse/' + file + '.webp', title, alt, supplement, caption:alt, ...inset});
  }
  for (const [chapter, plate] of Object.entries(plates)) {
    add(chapter, plate[column], chapter, plate[2], plate[3], false);
  }
  for (const row of supplements) {
    const [chapter, , , file, title, alt, inset] = row;
    add(chapter, row[column + 1], file, title, alt, true, inset);
  }
  entries.sort((a, b) => a.id.localeCompare(b.id));
  byEdition.set(edition, new Map(entries.map(plate => [plate.id, plate])));
}

export function platesFor(edition, chapter) {
  const entries = byEdition.get(edition);
  if (!entries || !/^\d{3}$/.test(chapter)) return [];
  const prefix = 'p-' + chapter + '-';
  return [...entries.values()].filter(plate => plate.id.startsWith(prefix)).map(plate => ({...plate}));
}

export function verse(edition, id) {
  const plate = byEdition.get(edition)?.get(id);
  if (!plate) return null;
  const {file, title, alt, supplement} = plate;
  return supplement ? {file, title, alt, supplement} : {file, title, alt};
}
