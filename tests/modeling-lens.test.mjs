// 模特兒課（課程、案例、互拍練習）：口令與學員原話逐字相同、照片與聲明齊全、不開訪客的鏡頭、同一套樣式、小卡帶得進洽詢表單。
// 站主 2026-12-25：「考慮對象是想要當模特兒的年輕女性，可能整體樣式與風格還是要跟其他技術教育訓練有所區隔」。
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8').replace(/\r\n/g, '\n');
const PAGES = ['education/modeling/index.html', 'education/modeling/cases/selfie-to-camera/index.html', 'education/modeling/second-shot/index.html'];
const [course, kase, practice] = PAGES.map((p) => read(p).replaceAll('&nbsp;', ' ')), data = read('_data/modeling.yml');
const parts = ['proof', 'film', 'spread', 'sky', 'pen', 'case-art'].map((n) => read(`_includes/education/lens-${n}.html`)).join('\n');
const cues = [...data.matchAll(/^ {2}- \{n: "(\d\d)", g: (\d), t: "(.+?)", say: "(.+?)", see: "(.+?)", fix: "(.+?)"\}$/gm)].map(([, n, g, t, say, see, fix]) => ({ n, g: Number(g), t, say, see, fix }));
const front = (s) => s.match(/^---\n([\s\S]*?)\n---/)[1];

test('20 句口令和〈情境口令〉那篇逐字相同，五組都有', () => {
  const post = read('_posts/2026-12-11-model-situational-cues.md'), groups = data.match(/^groups: \[(.+)\]$/m)[1].split(', ');
  assert.equal(cues.length, 20); assert.deepEqual([...new Set(cues.map((c) => c.g))], groups.map((_, i) => i));
  for (const c of cues) {
    const card = post.split(`id="msc-cue-${c.n}"`)[1]?.split('</article>')[0]; assert.ok(card, `文章裡找不到第 ${c.n} 條`);
    assert.ok(card.includes(`-title">${c.t}</h3>`), `第 ${c.n} 條的名稱和文章不同`);
    assert.ok(card.includes(`<p data-cue-main="${c.n}">${c.say}</p>`), `第 ${c.n} 條的口令和文章不同`);
    assert.ok(card.includes(`<dt>預期變化</dt><dd>${c.see}</dd>`), `第 ${c.n} 條的預期變化和文章不同`);
    assert.ok(card.includes(`<dd data-cue-fix="${c.n}">${c.fix}</dd>`), `第 ${c.n} 條的修正口令和文章不同`);
  }
});

test('四個原則：照片檔都在、每個都配得到一句口令', () => {
  const dir = data.match(/^dir: (.+)$/m)[1], points = [...data.matchAll(/^ {2}- \{n: "\d\d", cue: "(\d\d)", p: \[(.+?)\]/gm)], shots = points.flatMap((m) => [...m[2].matchAll(/"(\d+)"/g)].map((x) => x[1]));
  assert.equal(points.length, 4); assert.deepEqual([...shots].sort(), ['0146', '0232', '0252', '0524', '0561']);
  for (const m of points) assert.ok(cues.some((c) => c.n === m[1]), `口令 ${m[1]} 不存在`);
  for (const s of shots) for (const t of ['-480.jpg', '-480.webp', '-960.webp']) assert.ok(existsSync(join(ROOT, `${dir}${s}${t}`)), `缺 ${dir}${s}${t}`);
});

test('九種感覺都是〈我的七種拍法〉裡站主點名的作品', () => {
  const styles = read('_data/photo_style_routes.yml'), ids = [...data.matchAll(/^ {2}- \{id: "(\d+)"/gm)].map((m) => m[1]);
  assert.equal(ids.length, 9); for (const id of ids) assert.ok(styles.includes(`"${id}"`), `${id} 不在 photo_style_routes.yml`);
  assert.ok(course.includes('這九張是史旺基的攝影作品，不是學員照片。'));
});

test('學員的三句回答一字不改；照片與回饋的聲明都在', () => {
  for (const [n, s] of [['課程頁', course], ['案例頁', kase]]) {
    const t = s.replace(/<[^>]+>/g, '');
    for (const q of ['擔心學完再拍的時候，依然尷尬放不開。', '有很多不同動作可以去做結合，就不會不知道要擺什麼。然後結合蹲著、站著、坐著、靠牆……動作變得豐富多變。', '面對鏡頭不會覺得不知所措了，比較自然了。回家再多多練習，對鏡頭會更有自信！']) assert.ok(t.includes(q), `${n}少了學員原話：${q}`);
    for (const q of ['照片經學員同意公開，未經授權請勿轉載。攝影：史旺基 Swanky Hsiao。', '個人課後回饋', '不代表成效保證', '紅筆是為了說明才疊上去的，底下就是她拿到的精修照。']) assert.ok(t.includes(q), `${n}少了：${q}`);
  }
  assert.ok(kase.includes('不是她當天的課堂紀錄'), '案例頁要說明「在家練這一點」的句子不是她當天練的');
});

test('先試一句只是畫面：不碰訪客的鏡頭，頁面上也講清楚', () => {
  const js = read('assets/js/edu-lens.js') + read('assets/js/edu-second-shot.js');
  assert.doesNotMatch(js, /getUserMedia|mediaDevices|ImageCapture|MediaRecorder|capture=/); assert.doesNotMatch(course + kase + practice + parts, /type="file"|capture=|<video/);
  assert.ok(course.includes('這裡只是畫面，不會打開你的鏡頭，也不會拍照。'));
});

test('模特兒課、案例和互拍練習沿用同一套樣式', () => {
  for (const s of [course, kase, practice]) { assert.match(front(s), /^skin: lens$/m); assert.match(s, /<main id="main" class="education-page hall lx" data-hall="model" data-pen>/); assert.doesNotMatch(s, /<link|<style|modeling-case/); }
  assert.match(read('_includes/head.html'), /page\.skin == 'lens'[\s\S]{0,120}edu-lens\.css/); assert.match(read('_includes/scripts.html'), /page\.skin == 'lens'[\s\S]{0,120}edu-lens\.js/);
});

test('紅筆取用的筆觸都有定義；沒有 JavaScript 或減少動態時直接畫好', () => {
  const ids = new Set([...parts.matchAll(/id="(pn-[\w-]+)"/g)].map((m) => m[1])), css = read('assets/css/edu-lens.css');
  for (const m of (course + kase + practice + parts + read('_includes/education/zone-end.html')).matchAll(/href="#(pn-[\w-]+)"/g)) assert.ok(ids.has(m[1]), `lens-pen.html 沒有 #${m[1]}`);
  assert.match(css, /\.lx-js \.pn :is\(use, path\) \{[^}]*stroke-dashoffset/); assert.doesNotMatch(css, /^\.pn :is\(use, path\)/m);
  assert.match(css, /prefers-reduced-motion: reduce/);
});

test('互拍練習的分享連結不重複，每組都有兩句、看照片的方法和下一次嘗試', () => {
  const pairs = front(practice).split(/^  - id: /m).slice(1);
  // 已分享的網址要能繼續開到原來的練習。
  assert.deepEqual(pairs.map(p => p.split('\n')[0]), ['eyes', 'hands', 'stance', 'smile', 'light']);
  for (const pair of pairs) {
    for (const key of ['label', 'first', 'second', 'compare', 'retry']) assert.match(pair, new RegExp(`^    ${key}: \\S`, 'm'));
  }
  assert.ok(course.includes('/education/modeling/second-shot/'));
  assert.ok(read('llms.txt').includes(practice.match(/^description: (.+)$/m)[1]));
  assert.ok(practice.includes('service=model_coaching'));
  assert.doesNotMatch(practice, /免費試拍|免費拍攝/);
  for (const term of ['女性一對一', '通常 3 小時', '依時數、場地和需求報價', '5 張精修數位照片', '法定代理人', '不保證接案']) assert.ok(practice.includes(term), term);
});

test('洽詢小卡能跟著捲：外層不可以是 overflow: hidden', () => {
  assert.match(read('assets/css/edu-lens.css'), /\.hall\.lx \{ overflow: clip; \}/, 'education.css 的 .education-page { overflow: hidden } 會讓 position: sticky 失效，桌機選到最後一題就看不到洽詢鈕');
});

test('不請還沒報名的人把自拍寄過來；沒寫到的擔心，請她直接問', () => {
  assert.ok(kase.includes('後面兩個，你在家也可以先試，照片自己看就好。')); assert.ok(course.includes('沒寫到的，洽詢時都可以直接問。'));
});

test('站主 2026-12-25 核定的上課規則：說明和常見問題兩邊都一字不差', () => {
  const [head, body] = [front(course), course.split('\n---\n').slice(1).join('\n')];
  for (const s of ['現場的工作人員只有我一個。', '換衣服用場地的更衣室或附近的洗手間，課前會先告訴你在哪裡。', '為了讓你專心練習，現場不開放陪同。', '不同意公開也沒關係，上課內容、費用和 5 張精修照片都一樣。', '5 張精修照片可以放在你自己的社群。', '交件之後，沒選上的照片就會刪掉。', '下雨可以改期，訂金保留。上課 7 天前取消，訂金全退；7 天內取消，訂金留到改期那一次用。', '未滿 18 歲，日後每一次合作也要家長同意。']) for (const [n, t] of [['常見問題', head], ['頁面說明', body]]) assert.ok(t.includes(s), `${n}少了：${s}`);
  /* 不開放陪同是對滿 18 歲的學員說的；未成年怎麼安排還沒定，不可以寫成家長不能到場 */
  assert.equal(course.split('現場不開放陪同。').length - 1, course.split('現場不開放陪同。未滿 18 歲怎麼安排，洽詢時和家長一起確認。').length - 1);
  assert.equal(Number({ 五: 5, 六: 6, 七: 7, 八: 8 }[body.match(/先把這(.)件事寫在這裡/)[1]]), (body.match(/<li data-ink>\{\{ tk \}\}/g) || []).length, '開頭說幾件事，下面就要有幾條');
});

test('數字和單位之間用不斷行空格，手機上不會變成「3／小時」', () => {
  for (const p of PAGES) {
    const body = read(p).split('\n---\n').slice(1).join('\n').replace(/\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}/g, '').replace(/<[^>]*>/g, '\n');
    assert.deepEqual(body.match(/\d (小時|個工作天|張|歲|天|句|條|分鐘)/g) || [], [], `${p}：把這幾處的空格改成 &nbsp;`);
  }
});

test('洽詢小卡：四題、帶得進洽詢表單、說清楚資料留在哪裡', () => {
  assert.match(course, /from=model_coaching_card/); assert.match(read('contact/index.html'), /model_coaching_card/); assert.match(read('assets/js/edu-lens.js'), /sessionStorage\.setItem\('edu_brief'/);
  assert.equal((course.match(/<fieldset /g) || []).length, 4); assert.ok(course.includes('只留在這個分頁，關掉就沒了。帶到洽詢表單之後還可以改，按下送出才會寄給我。'));
  for (const s of [course, kase]) assert.match(s, /是否已滿 18 歲/);
});
