---
title: "GPT-6.3 Astra 追上 Fable 了嗎？我讓它做了四版史旺姬動畫"
seo_title: "GPT-6.3 Astra、Claude Fable 5.2 與 Gemini 4 Neon 比較：兩份評測、OpenAI 財務與 Codex 動畫實測"
date: 2026-12-12
published: true
categories: [technical]
tags: [GPT-6.3 Astra, Claude Fable 5.2, Gemini 4 Neon, Vals AI, Codex, Claude Code, Artificial Analysis, 程式化動畫, AI 影片, Agent Skills]
layout: article
cover_image: /assets/img/linkedin/astra-codex-video.jpg
cover_alt: "史旺姬轉動放映機旋鈕，膠卷上是她在黑板前指著機率圖的三個動畫姿勢"
hero_image: true
cta_context: agentic
related_posts:
  - shared-agent-context-agents-md-skills
  - ai-benchmarks-2026-landscape
  - ai-video-quality-review-three-verdicts
description: "GPT-6.3 Astra 做的四版史旺姬動畫，你會選哪一版？看完試片，再比較 Astra、Fable 和 Gemini 在兩份評測裡的表現。"
keywords: GPT-6.3 Astra, Claude Fable 5.2, Gemini 4 Neon, Vals AI, Codex, session, codex queue, 程式化動畫, Canvas, FFmpeg, Artificial Analysis, 史旺姬, 史旺基
extra_css: |
  .post-content .av-visual {margin:1.6rem auto;max-width:760px}
  .post-content .av-photo {max-width:540px}
  .post-content .av-visual img {display:block;width:100%;height:auto;border-radius:10px}
  .post-content .av-visual figcaption {text-align:left;margin-top:10px}
  .post-content .av-visual .av-team a {display:block;min-width:0}
  .post-content .av-more, .post-content .av-more code {overflow-wrap:anywhere;white-space:normal}
  .post-content .av-more {margin:1.25rem 0;padding:0 1rem;border-left:3px solid #e5a300}
  .post-content .av-more[open] {padding-bottom:.6rem}
  .post-content .av-visual .av-team img {min-width:0}
  .post-content pre.highlight, .post-content pre.highlight code {white-space:pre-wrap;overflow-wrap:anywhere}
  .post-content .av-takes {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:1.4rem auto}
  .post-content .av-takes figure {margin:0;background:#193b3c;border-radius:10px;overflow:hidden}
  .post-content .av-takes figcaption {margin:0;display:flex;align-items:center;justify-content:space-between;padding:6px 12px;color:#ffda75;text-align:left;font-weight:bold}
  .post-content .av-takes a {color:#fff;font-size:14px;text-decoration:underline}
  .post-content .av-takes video {display:block;width:100%;height:auto}
  .post-content .av-votes :is(td,th):not(:first-child) {text-align:center}
  .post-content .av-votes :is(th,td):first-child {width:36%}
  .post-content .av-votes td strong {display:inline-block;min-width:1.7em;background:#e1f2eb;color:#124d42;border-radius:6px}
  .post-content .av-votes td strong.av-low {background:#ffe4d4;color:#8d3110}
  @media(max-width:700px){.post-content .av-takes {grid-template-columns:1fr}}
  .post-content .av-film {display:block;width:100%;height:auto;background:#142c2e;border-radius:10px;margin:1rem auto}
  .post-content .av-tall {max-width:340px}
  .post-content .av-box {margin:1.6rem 0;background:#fffcf5;color:#232020;border:1px solid #ded5c5;border-radius:14px;padding:clamp(14px,3vw,24px)}
  .post-content .av-box figcaption {text-align:left;margin:12px 0 0;color:#58534a}
  .post-content .av-team {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
  .post-content .av-team div {background:#193b3c;color:#fff;padding:16px;border-radius:9px}
  .post-content .av-team strong {color:#ffda75;display:block;margin-bottom:6px}
  .post-content .av-log {list-style:none;margin:0;padding:0}
  .post-content .av-log li {display:grid;grid-template-columns:6.2em 1fr;gap:8px;padding:10px 0;border-bottom:1px solid #ded5c5}
  .post-content .av-log b {font-variant-numeric:tabular-nums;color:#805600}
  .post-content .av-data {display:table;table-layout:fixed;width:100%;margin:0;font-variant-numeric:tabular-nums}
  .post-content .av-data.av-rates :is(th,td):first-child {width:34%}
  .post-content .av-data.av-rates :is(th,td):last-child {width:23%}
  .post-content .av-data :is(th,td) {padding:10px 5px;white-space:normal;overflow-wrap:anywhere;text-align:right}
  .post-content .av-data :is(th,td):first-child {width:46%;text-align:left}
  .post-content .av-data.av-trio :is(th,td):first-child {width:34%}
  .post-content .av-data.av-trio :is(th,td) {padding:9px 2px;font-size:clamp(13px,3.6vw,17px)}
  .post-content .av-more summary {cursor:pointer;font-weight:bold;color:#765000;padding:10px 0}
  @media(max-width:600px){.post-content .av-team {grid-template-columns:1fr}.post-content .av-data {font-size:15px}}
---

OpenAI 讓 GPT-6.3 Astra 做了一支發表影片。鯨魚躍出海面，賽車在雨裡飛馳。我的要求看起來簡單多了，讓我的品牌角色史旺姬站在黑板前，把一句「今天天氣真……」講清楚。

我原本想知道，OpenAI 這次有沒有追上 Anthropic 的 Claude Fable 5.2。查了兩份評測，一份說 Fable 贏，一份說 Astra 贏。我決定挑一件自己真的要用的東西，先試試 Astra。

第一版看完，我嫌史旺姬醜。於是又做了三版。

## 四個史旺姬，你會選誰？ {#takes}

這堂課講的是 AI 怎麼學文字接龍。模型猜「今天天氣真好」，翻開原文，答案卻是「熱」。史旺姬要讓第一次接觸 AI 的人看懂，為什麼黑板上「熱」的長條會變長。

我從[第一集](#film)抽出第 21 秒到第 31.5 秒，四版共用同一段旁白。評分時打亂順序，先不看製作方式。

**先別按播放。** 光看四張圖，你最想讓誰來講課？選好再按播放，看完這 10.5 秒，你會不會改變心意？

<div class="av-takes" id="classroom-takes">
  <figure>
    <figcaption>試片 A<a href="{{ '/assets/img/technical/astra-codex-video/take-a.mp4' | relative_url }}" aria-label="另開試片 A">另開影片</a></figcaption>
    <video controls playsinline preload="none" width="1280" height="720" aria-label="史旺姬試片 A，10.5 秒" poster="{{ '/assets/img/technical/astra-codex-video/take-a.jpg' | relative_url }}" src="{{ '/assets/img/technical/astra-codex-video/take-a.mp4' | relative_url }}">
      <track kind="captions" srclang="zh-TW" label="繁體中文" src="{{ '/assets/img/technical/astra-codex-video/compare.vtt' | relative_url }}">
    </video>
  </figure>
  <figure>
    <figcaption>試片 B<a href="{{ '/assets/img/technical/astra-codex-video/take-b.mp4' | relative_url }}" aria-label="另開試片 B">另開影片</a></figcaption>
    <video controls playsinline preload="none" width="1280" height="720" aria-label="史旺姬試片 B，10.5 秒" poster="{{ '/assets/img/technical/astra-codex-video/take-b.jpg' | relative_url }}" src="{{ '/assets/img/technical/astra-codex-video/take-b.mp4' | relative_url }}">
      <track kind="captions" srclang="zh-TW" label="繁體中文" src="{{ '/assets/img/technical/astra-codex-video/compare.vtt' | relative_url }}">
    </video>
  </figure>
  <figure>
    <figcaption>試片 C<a href="{{ '/assets/img/technical/astra-codex-video/take-c.mp4' | relative_url }}" aria-label="另開試片 C">另開影片</a></figcaption>
    <video controls playsinline preload="none" width="1280" height="720" aria-label="史旺姬試片 C，10.5 秒" poster="{{ '/assets/img/technical/astra-codex-video/take-c.jpg' | relative_url }}" src="{{ '/assets/img/technical/astra-codex-video/take-c.mp4' | relative_url }}">
      <track kind="captions" srclang="zh-TW" label="繁體中文" src="{{ '/assets/img/technical/astra-codex-video/compare.vtt' | relative_url }}">
    </video>
  </figure>
  <figure>
    <figcaption>試片 D<a href="{{ '/assets/img/technical/astra-codex-video/take-d.mp4' | relative_url }}" aria-label="另開試片 D">另開影片</a></figcaption>
    <video controls playsinline preload="none" width="1280" height="720" aria-label="史旺姬試片 D，10.5 秒" poster="{{ '/assets/img/technical/astra-codex-video/take-d.jpg' | relative_url }}" src="{{ '/assets/img/technical/astra-codex-video/take-d.mp4' | relative_url }}">
      <track kind="captions" srclang="zh-TW" label="繁體中文" src="{{ '/assets/img/technical/astra-codex-video/compare.vtt' | relative_url }}">
    </video>
  </figure>
</div>
<script>
(function () {
  const clips = document.querySelectorAll('#classroom-takes video');
  clips.forEach(clip => clip.addEventListener('play', () => {
    clips.forEach(other => { if (other !== clip) other.pause(); });
  }));
})();
</script>

## 揭曉四種做法，哪一版最像史旺姬？ {#verdict}

我看完四版，留下這句話。

> 硬要選的話我會選B，但就真的只是堪用，不知道OpenAI的宣傳片到底怎麼辦到的

**B 就是我一開始嫌醜的那一版。**

<figure class="av-box">
  <table class="av-data av-votes">
    <thead><tr><th scope="col">我的評分</th><th scope="col">A</th><th scope="col">B</th><th scope="col">C</th><th scope="col">D</th></tr></thead>
    <tbody>
      <tr><th scope="row">角色辨識</th><td>3</td><td>3</td><td><strong>5</strong></td><td>3</td></tr>
      <tr><th scope="row">造型美感</th><td>2</td><td>2</td><td><strong>4</strong></td><td>2</td></tr>
      <tr><th scope="row">表情動作</th><td>2</td><td>2</td><td><strong class="av-low">1</strong></td><td>3</td></tr>
      <tr><th scope="row">鏡頭構圖</th><td>3</td><td>3</td><td>3</td><td>3</td></tr>
      <tr><th scope="row">教學清楚度</th><td>3</td><td>3</td><td>3</td><td>3</td></tr>
    </tbody>
  </table>
  <figcaption>我一個人的盲測，每項 1 到 5 分，5 分最高。評分時隱藏了版本名稱和做法，原片我已經看過。這裡沿用我當時看到的順序。教學清楚度是我的觀感，還沒測過學生看完懂多少。</figcaption>
</figure>

**C 最像史旺姬，動作分數卻最低。** ImageGen 畫了 18 個姿勢，程式跟著台詞換圖。看單張，我給造型美感 4 分，四版最高。一動起來，我在評分欄寫的是「人物看起來不會動，像是靜態的圖片組出來的」。

**D 的動作拿到四版最高的 3 分。** 這次用 Blender 做立體公仔、教具和攝影機。我給它的評語卻是「看起來非常獵奇」。有趣的是，D 的造型跟 A、B 一樣都是 2 分。只看分數，根本看不出我對這個公仔的反應。

剩下兩個都是程式畫的。A 重畫了向量角色，表情和手勢分開控制。B 是原本拿指示棒講課的二維動畫。攤開分數，**A、B 五項完全相同**。單看這五項，我說不出 B 贏了 A 哪一項。

如果把五欄分數直接相加，C 有 16 分，D 有 14 分，A、B 都是 13 分。照總分選，應該是 C。偏偏我要選的是一個能站在黑板前講課的人。她一動起來就像在換圖，臉畫得再像也補不回來。

我現在看 Astra 和 Fable 的排行榜，也會先問自己一件事。**哪一項要是只拿 1 分，其他項目再高，我也不會用？**

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>我選了並列最低分的 B。</strong>四版都沒讓我驚豔。連我最後挑的這版，角色辨識也只有 3 分，表情動作只有 2 分。</li>
    <li><strong>換張考卷，連誰比較省錢都會變。</strong>跑 Artificial Analysis 的題目，Astra 平均每題成本只有 Fable 的 23%。跑 Vals AI 的題目，Astra 反而貴了約一成。</li>
    <li><strong>重做旁白那一輪約占原片估價的 44%。</strong>影片端寫程式、做原版到換完旁白，按用量試算約 7.23 美元，其中 3.19 美元用在最後一輪。這筆估價不含後來的三版。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="本文大綱">
  <span class="article-toc-label">接下來想看哪一段？</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">三家旗艦怎麼選</span><ol class="article-toc-items">
      <li><a href="#scores">兩張榜，兩個冠軍</a></li>
      <li><a href="#build">同一套工具做網站</a></li>
      <li><a href="#trend">多等 40 分鐘值得嗎？</a></li>
      <li><a href="#sam">Sam 的最後一搏？</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">從展示到實作</span><ol class="article-toc-items">
      <li><a href="#games">兩款遊戲</a></li>
      <li><a href="#movement">相撲與機械手臂</a></li>
      <li><a href="#launch">我的 52.5 秒完整試片</a></li>
      <li><a href="#receipt">兩個 Codex 對話怎麼交接</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">值不值得再做</span><ol class="article-toc-items">
      <li><a href="#tokens">7.23 美元怎麼算</a></li>
      <li><a href="#cost">跟 Seedance 比成本</a></li>
      <li><a href="#quality">還得再叫 AI 認真一點嗎？</a></li>
    </ol></li>
  </ol>
</nav>

## 同樣三家旗艦，換一份考卷就換了冠軍 {#scores}

Artificial Analysis 在 X 上公布的成績，Claude Fable 5.2 以 65 比 64 領先 GPT-6.3 Astra。[[4]](https://x.com/ArtificialAnlys/status/2131467789378683090) 換到 Vals AI，Astra 以 71.74% 比 70.35% 反超。兩份評測都把 Google 的 Gemini 4 Neon 排在這三家裡的第三名。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) [[9]](https://www.vals.ai/benchmarks/vals_index)

<figure class="av-visual">
  <picture>
    <source media="(max-width: 640px)" srcset="{{ '/assets/img/technical/astra-codex-video/ranking-mobile.svg' | relative_url }}">
    <img src="{{ '/assets/img/technical/astra-codex-video/ranking.svg' | relative_url }}" alt="Artificial Analysis 綜合指數依序為 Fable 65、Astra 64、Neon 62，每題分別為 26.54、6.13、6.44 美元。Vals Index 依序為 Astra 71.74%、Fable 70.35%、Neon 69.76%，每題分別為 19.70、17.93、7.36 美元。">
  </picture>
  <figcaption>兩邊都按各自的總分排序，金額是各自每題的美元成本。第一組採 Artificial Analysis 標示 12 月 11 日的首發報告，第二組採台灣時間 12 月 12 日查到的 Vals 總榜。兩榜的分數單位和題目都不同。</figcaption>
</figure>

我把費用也放進來，才發現排名顛倒了兩次。第一套題，Astra 一題 6.13 美元，Fable 要 26.54 美元。第二套題換成 Astra 多付 1.77 美元。

**第一個差別在題目。** Vals 把金融、程式、法律、稅務四類工作，按各產業占美國國內生產毛額（GDP）的比重加權。換成我接案，客戶可不會照這個比例發工作給我。[[9]](https://www.vals.ai/benchmarks/vals_index)

| Vals 分項 | Astra | Fable | Neon |
|:---|---:|---:|---:|
| 操作終端機解題 | **71.72%** | 66.16% | 63.64% |
| 金融分析 | 65.95% | **69.47%** | 68.56% |
| 美國企業稅務研究 | 31.03% | 32.09% | **54.89%** |
{:.av-data.av-trio}

每一列換一個第一名。尤其是 Neon，總榜第三，到了稅務題卻比另外兩家高出二十多個百分點。反過來看，Astra 和 Fable 的總分只差 1.39 個百分點，Vals 標出的誤差各有約一個百分點。我會拿這張表選要試的工具，光憑名次還不敢把客戶的案子交出去。[[10]](https://www.vals.ai/comparison)

**第二個差別在等多久。** Vals 總榜裡，Neon 每題平均 31 分 17 秒，Fable 43 分 42 秒，Astra 56 分 38 秒。挑 Astra 拿到比 Neon 高 1.98 個百分點的總分，平均得多等 25 分 21 秒，多花 12.34 美元。要是讓它們晚上自己跑，我在意隔天有幾件能交。要是客戶正坐在旁邊等我改一張圖，這 25 分鐘就很長了。[[9]](https://www.vals.ai/benchmarks/vals_index)

**第三個差別在工具。** Artificial Analysis 把負責寫程式的模型和操作檔案、執行指令的工具配在一起測。這張程式代理榜（Coding Agent Index），Gemini 4 Neon 搭 Antigravity CLI 得 59 分，Fable 5.2 搭 Claude Code 是 58 分，Astra 搭 Codex 是 55 分。換工具也可能影響結果，很難把差距全算在模型頭上。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

## 三家都用同一套工具做網站，誰先交件？ {#build}

如果都用同一套工具呢？我找到一份三家都用 OpenHands 操作電腦的測試。Vals AI 的 Vibe Code Bench 給模型一份不到一頁的網站需求，做完再跑 20 到 60 項自動測試。[[16]](https://www.vals.ai/benchmarks/vibe-code-v1-1-1)

<figure class="av-box">
  <table class="av-data av-trio">
    <thead><tr><th scope="col">模型</th><th scope="col">得分</th><th scope="col">美元／題</th><th scope="col">平均耗時</th></tr></thead>
    <tbody>
      <tr><th scope="row">GPT-6.3 Astra</th><td><strong>85.22%</strong></td><td>16.01</td><td>約63分</td></tr>
      <tr><th scope="row">Fable 5.2</th><td>83.52%</td><td>22.13</td><td>40分37秒</td></tr>
      <tr><th scope="row">Gemini 4 Neon</th><td>80.23%</td><td><strong>6.76</strong></td><td><strong>23分38秒</strong></td></tr>
    </tbody>
  </table>
  <figcaption>Vibe Code Bench v1.1.1，選列三款模型。分數是網站功能測試的平均通過率。</figcaption>
</figure>

工具相同，推理強度卻不同。Astra 用 Max，Fable 用 High，Neon 用 xHigh，各家的檔位也沒有統一尺度。**我做動畫時的 Astra 只開到 Medium。** [[17]](https://www.vals.ai/blogs/gpt-6-3-astra-evaluation) [[25]](https://www.vals.ai/models/google_gemini-4-neon)

這一回，Astra 比 Fable 多了 1.70 個百分點，差距比 Vals 列出的兩個誤差值（±2.62 和 ±3.25 個百分點）都小。我會先看另一組數字。Astra 每題少花 6.12 美元，卻得多等二十幾分鐘。要是我得坐在旁邊，等它交出畫面才知道下一步怎麼改，Neon 的速度就很誘人。[[10]](https://www.vals.ai/comparison)

我也去看了 Arena 的網頁開發榜。Astra（Max）出現在榜首位置，旁邊卻多了一個小標記 **AutoEval**，代表自動評估。我不會把它寫成「真人票選第一名」。[[18]](https://arena.ai/leaderboard/code/webdev)

## 給 AI 更多時間，能換到什麼？ {#trend}

從 GPT-6.2 到 6.3，Astra 在 Artificial Analysis 綜合指數多了 2 分，每題只多用約四千個輸出單位（token）。Fable 5.2 領先 6.3 一分，每題平均卻多輸出約 23 萬個 token。兩家一般文字輸出每百萬個 token 都是 40 美元。把這 23 萬個按牌價換算，約 9.20 美元，還不到每題價差 20.41 美元的一半。其餘差額要拆開看輸入、快取等費用，單看輸出量算不出來。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

Google 走了另一條路。從 Gemini 4 Carbon（high）到 Neon（xhigh），每百萬個輸出 token 從 20 美元降到 15 美元，輸出速度也從每秒約 57 個提高到 110 個。Artificial Analysis 按 Carbon 原價計算，兩代的平均每題費用從 7.76 降到 6.44 美元。[[11]](https://artificialanalysis.ai/articles/gemini-4-neon-intelligence-gain/)

我回去翻了兩個 Codex 對話的紀錄。網站端和影片端用的都是 `gpt-6.3-astra`，都設在 Medium（中等）。如果再往上調三檔呢？Vals AI 剛好測了五種推理強度。[[17]](https://www.vals.ai/blogs/gpt-6-3-astra-evaluation)

<figure class="av-box">
  <table class="av-data av-trio">
    <thead><tr><th scope="col">推理強度</th><th scope="col">總分</th><th scope="col">分鐘／題</th><th scope="col">美元／題</th></tr></thead>
    <tbody>
      <tr><th scope="row">Low</th><td>56.3%</td><td>6.0</td><td>1.68</td></tr>
      <tr><th scope="row"><strong>Medium</strong></th><td><strong>66.1%</strong></td><td>—</td><td>—</td></tr>
      <tr><th scope="row">High</th><td>68.0%</td><td>16.8</td><td>5.31</td></tr>
      <tr><th scope="row">Extra High</th><td>69.2%</td><td>—</td><td>—</td></tr>
      <tr><th scope="row">Max</th><td>71.7%</td><td>56.6</td><td>19.70</td></tr>
    </tbody>
  </table>
  <figcaption>Vals Index 的平均成績。破折號表示原文這段沒列數字。粗體是我用的推理檔位，66.1% 是 Vals 的測試分數。</figcaption>
</figure>

從 High 加到 Max，平均一題多等近 40 分鐘，多花 14.39 美元。值不值得？在 Vals 測的 21 項評測裡，有 12 項 High 已經跟 Max 相差不超過兩個百分點。但剛才那張做網站的考卷，Max 比 High 高了 **11.1 個百分點**。[[17]](https://www.vals.ai/blogs/gpt-6-3-astra-evaluation)

影片端追加三版時，對話紀錄裡的推理強度仍是 Medium。改的是畫法，C 還多用了圖像模型。這四版可以讓我選喜歡的做法，至於把 Astra 調到 Max 會不會畫得更好，這次沒測。

<details class="av-more" markdown="1">
<summary>如果讓 Astra 一路做到明天早上呢？看限時推理的得失</summary>

還有一種玩法，乾脆告訴它「明天早上交」。一般模式可以指定推理強度。換成 persistent，則是給模型一個截止時間，讓它在期限內反覆嘗試。[[2]](https://openai.com/index/introducing-gpt-6-3-astra/) Artificial Analysis 沿用各項測試原本的時限，通常短於 24 小時。這批數字看不出把時間用到上限會怎樣。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

在 FrontierCode-AA 2.0 程式測試裡，Codex 搭 GPT-6.3 Astra，從一般推理設定的最高檔 max 換成 persistent，分數從 **45 升到 48**。同一項測試，Claude Code 搭 Claude Fable 5.2 是 49。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

在要操作終端機解科學問題的 Terminal-Bench-Science 0.1，GPT-6.3 Astra 從 max 的 **83% 降到 persistent 的 79%**。同一份報告裡，綜合指數從 max 的 64 降到 persistent 的 63，跑一題花的錢約為 max 的三倍。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

還有一項退步值得留意。AA-Omniscience 測的是碰上不會的題目，模型願不願意說不知道。GPT-6.3 Astra 比上一代更常猜，這項測試的幻覺率從 59% 升到 64%。這個比例只適用於該測試，不能解讀成平常每問一百題就錯六十四題。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

</details>

## 這是 Sam Altman 的最後一搏嗎？ {#sam}

12 月 1 日，路透社引述《The Information》的消息，OpenAI 今年預計消耗約 **450 億美元現金**。這個全年預估值看不出公司還剩多少現金。[[12]](https://www.channelnewsasia.com/business/openai-expects-cash-burn-surge-45-billion-in-2026-information-reports-6597241)

12 月 8 日，《財星》把接班問題直接丟給 OpenAI 共同創辦人 Greg Brockman，問公司上市前會不會換執行長。他沒正面回答。截至 12 月 12 日，OpenAI 官網仍列 Sam Altman 為執行長。[[13]](https://fortune.com/2026/12/08/openai-greg-brockman-leader-in-waiting-ipo-2027-most-likely-simple-business/) [[14]](https://openai.com/our-structure/)

到了台灣時間 12 月 12 日凌晨，Sam 自己發文，先請大家原諒上一個模型，接著說「We are so back.」還特別提到，這次的發表影片是 Astra 自己做的。[[15]](https://x.com/sama/status/2131470192236515461)

<figure class="av-visual av-photo">
  <a href="{{ '/assets/img/technical/astra-codex-video/sam-altman.jpg' | relative_url }}"><img src="{{ '/assets/img/technical/astra-codex-video/sam-altman.jpg' | relative_url }}" alt="Sam Altman 請大家原諒上一代模型，稱 Astra 自己做了發表影片，配圖是雨中的紅色賽車。"></a>
  <figcaption>Sam Altman 的 X 公開嵌入貼文截圖，台灣時間 12 月 12 日凌晨。<a href="https://x.com/sama/status/2131470192236515461">看原文與影片</a></figcaption>
</figure>

OpenAI 發表 GPT-6.3 Astra 的那支影片，開頭是一顆地球。大約第 17 秒，畫面打出一行字，說眼前看到的東西全由 GPT-6.3 Astra 製作。接著有貨櫃船、躍出海面的鯨魚，最後還有雨中的賽車。[[1]](https://x.com/OpenAI/status/2131466959531442389)

OpenAI 說，模型能照分鏡安排動作、修改局部場景。介紹長時間推理模式（persistent mode）時，官方還舉了一個例子，讓模型自己寫出把場景畫成影格的程式，再反覆調整光線。[[2]](https://openai.com/index/introducing-gpt-6-3-astra/) 我把貼文丟給 ChatGPT，問怎麼做。它建議先用 Remotion 做 30 秒，之後再加入 Blender。[[3]](https://chatgpt.com/share/6b1c7e61-0028-83ec-8390-6cc79402157c)

這是 ChatGPT 給我的建議，OpenAI 在這段影片裡沒交代實際用了哪些軟體。

我看完這幾則消息，確實冒出「最後一搏」這個念頭。但我找不到董事會決定換人的證據，也沒有資料能把 Astra 的推出時間和接班傳聞連起來。

倒是發表文裡有個比跑分更有意思的決定。OpenAI 宣布 ChatGPT Plus、Pro 和 Business 用戶能用的 Astra 額度提高到上一代的三倍。[[2]](https://openai.com/index/introducing-gpt-6-3-astra/) 我會把它看成一場賭注。讓人多試幾次，能不能讓原本只問「影片怎麼做」的人，下個月還願意付錢，回來做第二集？

我會想再試，還有一個原因。別人拿同一個模型做的東西，有些看起來比我的小教室難得多。

## 一座城市、一群浮島，同一個人給 Astra 的兩道題 {#games}

看 Chubby（@kimmonismus）貼的第一段遊戲錄影，我建議直接拉到一分半。車子開過一整排棕櫚樹，接著鏡頭跟著人走到沙灘。原來路邊的風景真的走得進去。[[19]](https://x.com/kimmonismus/status/2131522912675156443)

<figure class="av-visual">
  <div class="av-team">
    <a href="https://x.com/kimmonismus/status/2131522912675156443"><img src="{{ '/assets/img/technical/astra-codex-video/chubby-city.jpg' | relative_url }}" alt="黃色跑車駛過雨後的街頭，左下角的小地圖顯示街道。"></a>
    <a href="https://x.com/kimmonismus/status/2131531545668182490"><img src="{{ '/assets/img/technical/astra-codex-video/chubby-islands.jpg' | relative_url }}" alt="橘色小角色跳往下一座浮島，前方有一棵紅樹和一排寶石。"></a>
  </div>
  <figcaption>Chubby 的兩段試玩錄影。城市駕駛取自第 25 秒，浮島冒險取自第 73 秒。點各張圖可到 X 看原片。</figcaption>
</figure>

作者說，第一款是他要求的《俠盜獵車手》風格遊戲，給一次提示，再追加一次要求。35 個立體模型都是用 Python 控制 Blender 從頭建的，再用 Three.js 把場景放進瀏覽器。第二款換成九〇年代《Spyro》風格的平台遊戲。車道變成浮島，路標換成寶石，連在空中往哪裡跳都看得出來。他說這次只下了一次提示。[[19]](https://x.com/kimmonismus/status/2131522912675156443) [[20]](https://x.com/kimmonismus/status/2131531545668182490)

這兩段錄影各兩分鐘。我能看到角色跑動、跳躍、穿過傳送門，卻看不到背後改過幾輪程式，也沒拿到專案逐一清點模型。**人只說了一次，不代表電腦只做了一次。** 如果要和我那支動畫比成本，還得知道中間用了哪些工具、跑了多久、失敗過幾次。

## 看懂一場相撲，跟伸手把水倒進杯子裡 {#movement}

再看日本的 AGI ラボ。這次先有影片，交給 Astra 的工作是講解一場相撲比賽。我會建議把這段 59 秒的示範停在**第 35 秒**。[[21]](https://x.com/ctgptlb/status/2131508442670227759)

<figure class="av-visual">
  <a href="https://x.com/ctgptlb/status/2131508442670227759"><img src="{{ '/assets/img/technical/astra-codex-video/agi-sumo.jpg' | relative_url }}" alt="相撲慢動作旁有斜上方和正上方的兩張軌跡圖，下方時間軸標出換步等動作。"></a>
  <figcaption>AGI ラボ 示範截圖。左上角以四分之一速度重播，右邊用兩個角度畫相對位置，下方把換步、投技和解說標在同一條時間軸上。點圖看原片。</figcaption>
</figure>

字幕說，力士換了一下腳步，重新穩住身體。如果剛才只顧著看兩個人怎麼扭在一起，現在倒回去，只看腳。這就是我想在教材裡做到的效果。

作者說，取得影片和剪輯也都交給 Astra。OpenAI 自己則示範過，讓模型看一段 AI 生成的網球比賽，配合擊球聲，從單一機位重建球的立體路徑。[[2]](https://openai.com/index/introducing-gpt-6-3-astra/) 相撲片右側標的是「模式圖」，我沒看到拿場上實測座標比對的資料。拿它幫觀眾看懂換步，跟拿它判斷誰先出界，對精度的要求差很多。

換成我教攝影，我會拿一段側拍來試。模特兒沒動，攝影師只往旁邊跨了半步，背景那根電線桿就從頭頂移開了。把攝影師、模特兒和電線桿畫成俯視圖，再讓學生猜，攝影師下一步該往哪裡移？

那如果 Astra 得自己動手呢？Artificial Analysis 讓模型控制一支實體機械手臂，試著倒飲料、收積木。初版共八項桌上任務，事先不給解題示範。完成拿 100 分，做到一半也可能拿到部分分數。[[23]](https://artificialanalysis.ai/articles/aa-robotics/)

<figure class="av-visual av-photo">
  <a href="https://x.com/ArtificialAnlys/status/2131542968603668871"><img src="{{ '/assets/img/technical/astra-codex-video/aa-robotics.jpg' | relative_url }}" alt="AA-Robotics 圖中，Astra 三代的平均成績從 69、79 升至 96，平均時間從約 30 分鐘縮到約 22 分鐘。"></a>
  <figcaption>Artificial Analysis 的 AA-Robotics v0.1 動畫第 44 秒。越往左越快，越往上分數越高。圖上的 Google 模型沒有 Gemini 4 Neon，不能拿來補前面三家同場的成績。</figcaption>
</figure>

沿著紫色箭頭看，14 週之內，GPT-6 Astra、6.2、6.3 的平均分數從 **69 到 79，再到 96**。從圖上估讀，6.3 每題約 22 分鐘，Fable 5.2 約 41 分鐘、75 分。96 分不等於倒一百杯水、成功九十六杯。[[22]](https://x.com/ArtificialAnlys/status/2131542968603668871) [[23]](https://artificialanalysis.ai/articles/aa-robotics/)

水有沒有倒進杯子，拿起杯子就知道。看完史旺姬的動畫，要怎麼知道觀眾聽懂了？

## 52.5 秒的完整試片，最後請看窗外 {#launch}

我真正想做的是[給一般人看的 AI 教材]({{ '/education/ai/learn/ai-basics/' | relative_url }})。如果史旺姬問一句「今天天氣真……」，觀眾能不能在她公布答案以前，先在心裡接一個字？

這個問題只需要一塊黑板。

這是《給一般人的 AI 動畫教室》第一集〈AI 到底怎麼學會說話？〉，主持人是我的品牌角色史旺姬。第一版旁白我不太滿意，後來換成《金瓶梅》專案裡用過的台灣華語聲線，連嘴形一起重算。下面是換過聲音的完整版本，盲測裡的 B 就從這裡截出來。

<figure id="film">
  <video class="av-film" controls playsinline preload="none" width="1280" height="720" aria-label="AI 到底怎麼學會說話？橫式試片" poster="{{ '/assets/img/technical/astra-codex-video/wide.jpg' | relative_url }}" src="{{ '/assets/img/technical/astra-codex-video/wide.mp4' | relative_url }}">
    <track kind="captions" label="繁體中文" srclang="zh-TW" src="{{ '/assets/img/technical/astra-codex-video/lesson.vtt' | relative_url }}">
  </video>
  <figcaption>橫式試片，52.5 秒。片頭沿用舊名「史旺姬的 AI 動畫教室」，改名的插曲在<a href="#receipt">兩個對話的交接紀錄</a>。注意第 23 秒黑板上的「熱」，再看第 30 秒那根長條怎麼變。最後五秒，留意黑板上的窗戶。<a href="{{ '/assets/img/technical/astra-codex-video/wide.mp4' | relative_url }}">另開影片</a></figcaption>
</figure>

<details class="av-more">
  <summary>看手機直式版，對照黑板和手勢的位置</summary>
  <video class="av-film av-tall" controls playsinline preload="none" width="720" height="1280" aria-label="AI 到底怎麼學會說話？直式試片" poster="{{ '/assets/img/technical/astra-codex-video/tall.jpg' | relative_url }}" src="{{ '/assets/img/technical/astra-codex-video/tall.mp4' | relative_url }}">
    <track kind="captions" label="繁體中文" srclang="zh-TW" src="{{ '/assets/img/technical/astra-codex-video/lesson.vtt' | relative_url }}">
  </video>
  <a href="{{ '/assets/img/technical/astra-codex-video/tall.mp4' | relative_url }}">另開直式影片</a>
</details>

我的評語很簡單。**影片已經堪用。史旺姬嘛，我還是覺得蠻醜的。**

不過，跟我之前用 Claude Code 生向量角色的經驗比起來，這次已經好很多了。這是我看完兩次作品的感想。當時沒拿同一份腳本、參考圖和修改次數做對照，不能拿來排模型名次。

看完影片，我想問一個沒學過 AI 的人，「模型把『好』猜成最可能的答案，你敢不敢就這樣出門，不帶傘？」

如果他能說出「我還沒看窗外」，這 52.5 秒就教到我想教的事了。

### 黑板上那根長條，教對了嗎？ {#frames}

「好」、「熱」、「冷」都接得上。片裡刻意讓「好」拿到 65%，原文偏偏寫「熱」，只拿到 20%。揭曉後，「熱」那根長條才變長。

<figure class="av-visual">
  <div class="av-team">
    <img src="{{ '/assets/img/technical/astra-codex-video/board-23.jpg' | relative_url }}" alt="第 23 秒，黑板上熱的機率只有 20%。">
    <img src="{{ '/assets/img/technical/astra-codex-video/board-30.jpg' | relative_url }}" alt="第 30 秒，熱的長條變長。">
  </div>
  <figcaption>同一支試片的第 23 秒和第 30 秒。盯著「熱」看，這就是我想讓觀眾看懂的那一步。</figcaption>
</figure>

<details class="av-more" markdown="1">
<summary>20% 是怎麼來的？訓練和回答差在哪裡？</summary>

這裡有兩個地方容易教錯。第一，**20% 是教學示意值**，畫面只列三個選項。實際訓練時，模型預測的單位是一小塊文字（token），可能比一個字更短，也可能包含好幾個字。模型按照預測和原文之間的差距調整內部參數。片裡把一大堆計算縮成一根長條。旁白說「微調內部的數值」，指的是這一步調整參數的動作。這裡講的是模型怎麼學文字接龍，沒有另外拿一批專門的資料做微調訓練（fine-tuning）。

第二，到了回答階段，片中把選出的文字接回句尾，再預測下一塊。這個動作改變了下一輪看得到的文字，跟訓練時調整參數是兩件事。最後黑板上的窗簾拉開，外面正在下雨。「今天天氣真好」接得很順，對窗外的天氣卻沒有證明力。[教材裡可以自己玩一次文字接龍]({{ '/education/ai/learn/ai-basics/llm/' | relative_url }})。

</details>

### 換掉旁白，為什麼連嘴形都重算？ {#next}

我想先聽第一句。「今天天氣真……換你接！」把畫面關掉，只聽聲音，從「真」到「換你接」之間，有沒有留一點時間讓人猜？每段都排 5.25 秒，程式很好寫，老師講話可不見得這麼整齊。

原版 B 用程式在瀏覽器畫布上重畫角色。嘴形的祕密很簡單，聲音越大，嘴巴大致張得越開。所以她會跟著講話，卻分不出同樣音量的「一」和「烏」該怎麼擺嘴形。只查聲音和畫面有沒有一樣長，永遠查不出這個問題。

<details class="av-more" markdown="1">
<summary>舊旁白為什麼有時停太久，有時又趕著講？</summary>

第一版用 Windows 內建的 Hanhan 試讀。把十個試音檔攤開看，最後兩句剛好是最短和最長的。程式把每段開頭的 0.12 秒留白，剩下 5.13 秒放語音。

<figure class="av-box">
  <table class="av-data">
    <thead><tr><th scope="col">台詞開頭</th><th scope="col">試音檔長度</th><th scope="col">段尾剩餘</th></tr></thead>
    <tbody>
      <tr><th scope="row">「那麼，今天天氣真好……」</th><td>3.61 秒</td><td>1.52 秒</td></tr>
      <tr><th scope="row">「等等！要知道外面……」</th><td>4.93 秒</td><td>0.20 秒</td></tr>
    </tbody>
  </table>
  <figcaption>試音檔長度用取樣數除以每秒 22,050 次取樣算出。段尾剩餘是音檔播完到這一段結束的時間，沒扣掉音檔本身的靜音。</figcaption>
</figure>

</details>

新版用 Microsoft Edge 的台灣華語聲線 `zh-TW-HsiaoChenNeural`，語速調低 6%，音高調低 2 Hz。最後一句也從「等等！要知道外面有沒有下雨，還得看窗外」改成「外面有沒有下雨？看看窗外就知道了」。

新版每段開頭改留 0.10 秒。第二句從第 5.25 秒開始，旁白就排在第 5.35 秒。

「好、熱、冷，都可以。那 AI 怎麼學呢？」這句拿到的音檔長 5.62 秒，乍看超過每段安排的 5.25 秒。實際量波形，末尾有一段靜音。剪掉多餘的靜音後，音檔在第 10.29 秒播完，離這段結束還有 0.21 秒。整句不用加速，原本的轉場也不用搬。

聲音的起伏變了，史旺姬每一格嘴巴要張多大就得跟著重算。換過旁白，十段字幕也重新核對。這一輪修改，片長一秒都沒變。

<figure class="av-box">
  <div class="av-team">
    <div><strong>橫版　1280 × 720</strong>史旺姬站左邊，黑板在右邊。講到機率時，鏡頭推近黑板。</div>
    <div><strong>直版　720 × 1280</strong>黑板移到上方，史旺姬站下方。手勢跟著移動，字幕也重新斷行。</div>
  </div>
  <figcaption>兩版各有 10 段，每段 5.25 秒。10 × 5.25 × 24 ＝ 1,260 格。第 10.5、36.75、47.25 秒換鏡頭，合計 4 鏡。</figcaption>
</figure>

第一版直式漏了書架，橫式推近黑板時，畫面邊緣還留著半截手臂。這些地方可以改繪製位置和顯示條件，再看同一格。對我來說，**改一個地方，別的地方能照舊**，是這套做法最值得留下來的部分。

<details class="av-more" markdown="1">
<summary>怎麼驗出 52.5 秒、1,260 格？</summary>

原版用 Canvas 2D 畫圖，透過 Playwright 控制瀏覽器，再交給 FFmpeg 合成影片。聲音每秒取樣 48,000 次，畫面每秒 24 格，每格分到 2,000 個數值。程式把它們取絕對值再平均，用來決定嘴巴要張多大。

想核對片長和格數，可以下載上面的橫式影片，用 FFmpeg 附的 `ffprobe` 讀檔。我拿兩個版本實際查過，橫式的輸出如下。

~~~sh
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,duration,nb_frames -of default=nw=1 wide.mp4
~~~

~~~text
width=1280
height=720
r_frame_rate=24/1
duration=52.500000
nb_frames=1260
~~~

</details>

## 兩個 Codex 對話，訊息送到了嗎？ {#receipt}

「我要怎麼知道那個 session 有收到訊息？畫面上其實看不出來。」

我把檔案分成兩個版本庫（repo），也就是兩個各自記錄修改歷史的專案。另外開兩個 Codex 工作階段（session），各自在自己的專案裡做事。**檔案放哪裡，和誰知道我剛才改了主意，是兩個問題。**

<figure class="av-box">
  <div class="av-team">
    <div><strong>網站端　swanky.github.io</strong>選教材、找圖、整理品牌規範。保留原文，收到試片後把成品放回文章。</div>
    <div><strong>影片端　swanky-ai-video</strong>讀入指定素材，拆旁白、畫角色、輸出兩種尺寸，記錄每次檢查的結果。</div>
  </div>
  <figcaption>去程帶教材與角色參考圖，回程交影片、字幕和檢查紀錄。影片端把 11 份來源複製到影片專案裡，逐份留下檔案指紋，日後可以比對教材有沒有換過。</figcaption>
</figure>

我先在網站這邊討論做法，拿整理好的提示詞到影片專案開工。兩邊各有一份 `AGENTS.md`，寫著這個專案怎麼做事。能反覆使用的操作步驟則寫成 Skill，可以把它想成工作手冊。

<details class="av-more" markdown="1">
<summary>兩個專案的 Skill 為什麼放在不同目錄？</summary>

這裡還有個小插曲。網站這邊的 Codex 一開始照本站習慣，建議把手冊正本放在 `.agents/skills/`。等它真的去讀影片專案的規則，才發現方向剛好相反。

- **網站專案**維護 `.agents/skills/`，再用同步程式產生 Claude Code 要讀的副本。
- **影片專案**把動畫手冊放在 `.claude/skills/programmatic-video/SKILL.md`。Codex 讀到的 `.agents/skills/programmatic-video/SKILL.md` 只負責帶它去讀正本。

兩邊都能用同一套工具，手冊放哪裡卻得看各自的專案。這次影片由 Codex 製作，沒有再開 Claude Code 跑一次。想看網站這一端怎麼同步，我在[共用規則與技能這篇]({{ '/technical/shared-agent-context-agents-md-skills/' | relative_url }})寫過。

</details>

我不想來回切視窗貼提示詞，所以請網站端直接告訴影片端，系列叫《給一般人的 AI 動畫教室》，由史旺姬主持。先前那支拿《金瓶梅》檢索數據做的 30 秒無聲圖解，只是網站動畫試片。

第一次直接送，系統回了 `already has an active writer`。另一個程序正在用那個對話。後來改用我這台電腦上 Codex CLI 0.177.1 的 `queue` 指令，把訊息排進指定對話。

<details class="av-more" markdown="1">
<summary>看 Codex 跨對話排隊指令</summary>

請把尖括號那段連同括號換成自己的目標對話 ID。下面是縮短過的例子。

~~~sh
codex queue --thread "<目標對話 ID>" --message "請回覆系列名稱、哪支只是試片，以及目前可看的檔案。"
~~~

</details>

<figure class="av-box">
  <ol class="av-log">
    <li><b>07:20:34</b><span>收到訊息編號。只知道排進去了。</span></li>
    <li><b>07:28:30</b><span>對方已在檢查轉場，這則訊息仍在排隊。</span></li>
    <li><b>07:29:44</b><span>查不到那筆排隊紀錄了。還缺對方的回答。</span></li>
    <li><b>07:29:50</b><span>讀到對方回覆，列出系列名、《金瓶梅》的用途和兩版試片位置。</span></li>
  </ol>
  <figcaption>2026 年 12 月 12 日，台北時間。從排入到看到回覆隔了 9 分 16 秒。這是查詢紀錄，無法精確推算對方何時讀到，更不能拿來算製片速度。</figcaption>
</figure>

看到「手腕會動了」，我只能確定另一邊在做事。對方回了「《金瓶梅》僅作網站試片參考」，我才知道這次交代的事有傳過去。

有回覆之後，還得看檔案。影片端同意統一系列名，**試片左上角仍寫著「史旺姬的 AI 動畫教室」**。第一版在訊息送達前就做好了，後來重做旁白也保留了原來的片頭。有了這封回覆，我能確認的是對方收到了要求。要驗收改名，還得打開影片看第一格。

後來換影片端找我，想討論怎麼重做史旺姬。早上 8 點 25 分，它先後送了兩次，兩次都撞到同一個 `active writer` 錯誤。這回沒有排隊成功的編號。直到我追問，網站端才主動翻另一邊的紀錄，讀到提案。等四版都評完，影片端回報又有三次沒送成。最後靠的是影片專案留的一份交接紀錄，網站端照著它找到評分表和四支影片，逐一比對檔案指紋。

我原本期待的體驗比較像 Claude Code 的 Agent Teams，每位成員有自己的收件匣。[[24]](https://code.claude.com/docs/en/agent-teams) 這次是各自開啟的兩個 Codex 對話。從排隊到看到回覆，這次隔了 9 分 16 秒。最後旁白確實換了，片頭卻沒改。現在我驗收時，會把每一項要求對回成品。

## 原片的六輪 Codex 用量，按 API 牌價估算約 7.23 美元 {#tokens}

這兩個對話一起工作，花了多少錢？我能算得最清楚的是影片端，以下只算 **B 所在的 52.5 秒原片**。後來追加 A、C、D 的開發、生圖和算圖都在這筆估價之外。

我把影片端的用量紀錄切在新版旁白做完的那一刻。從早上 7 點 13 分開始盤點專案，到 7 點 48 分交出新版，六輪對話共記了 121 筆用量，合計 **10,882,903 個 token**。裡面也包含建立動畫製作手冊的工作。網站端選題、後來翻舊帳和寫這篇文章都沒算進去。

一支不到一分鐘的片，怎麼會用到一千多萬個 token？因為 Codex 每走一步，都可能再讀一次前面的對話、程式和工具回報。相同的內容讀了好幾次，用量會累加。好在有些內容能直接從快取讀回來，價格便宜得多。

<figure class="av-box">
  <table class="av-data">
    <thead><tr><th scope="col">影片端工作</th><th scope="col">用量筆數</th><th scope="col">估計美元</th></tr></thead>
    <tbody>
      <tr><th scope="row">盤點、建手冊、做初版</th><td>62</td><td>3.65</td></tr>
      <tr><th scope="row">回覆網站端、查舊聲線</th><td>7</td><td>0.40</td></tr>
      <tr><th scope="row">換旁白、重算、驗片</th><td>52</td><td>3.19</td></tr>
      <tr><th scope="row">合計</th><td>121</td><td>7.23</td></tr>
    </tbody>
  </table>
  <figcaption>依 2026 年 12 月 12 日 GPT-6.3 Astra 標準 API 牌價換算。合計先加總再四捨五入，和各列相加差一美分。這筆估價不含人力、電費和設備，也不再加上訂閱月費。</figcaption>
</figure>

其中最值得回頭看的是換旁白。**重做聲音這一輪，約占影片端 Codex 估計費用的 44%。** 這 3.19 美元算的是 Codex 查工具、改程式、重算和驗片時用的 token。光看這個數字，不能說配音服務收了我 3.19 美元。

### 同一批用量，換三張價目表

輸入共 10,842,865 個 token，其中 10,672,512 個命中快取，占 98.43%。扣掉這部分，一般輸入剩 170,353 個。輸出共 40,038 個，已含推理用量。

<figure class="av-box">
  <table class="av-data av-rates">
    <thead><tr><th scope="col">模型</th><th scope="col">每百萬單價</th><th scope="col">試算美元</th></tr></thead>
    <tbody>
      <tr><th scope="row">GPT-6.3 Astra</th><td>8／0.40／40</td><td>7.23</td></tr>
      <tr><th scope="row">Claude Fable 5.2</th><td>8／0.20／40</td><td>5.10</td></tr>
      <tr><th scope="row">GPT-5.4 mini</th><td>0.75／0.075／4.50</td><td>1.11</td></tr>
    </tbody>
  </table>
  <figcaption>單價依序是一般輸入、讀取快取、輸出，單位為美元。只有第一列用這個模型實作過。另兩列固定用量和快取命中率，只換單價。三列都沒另計快取寫入費，這批紀錄的寫入欄位為零，換服務未必如此。</figcaption>
</figure>

套用 Astra 的單價，算式是（170,353 × 8 ＋ 10,672,512 × 0.40 ＋ 40,038 × 40）÷ 1,000,000，得到 7.2333488 美元。若相同的輸入全按一般價計，結果會是 **88.34 美元**。這是假設完全沒命中快取的對照，並非實際省下來的金額。[[6]](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

<figure class="av-visual">
  <picture>
    <source media="(max-width: 640px)" srcset="{{ '/assets/img/technical/astra-codex-video/cache-mobile.svg' | relative_url }}">
    <img src="{{ '/assets/img/technical/astra-codex-video/cache.svg' | relative_url }}" alt="相同用量，按實際快取比例估算 7.23 美元，全部輸入按一般價估算 88.34 美元。">
  </picture>
  <figcaption>只改輸入計價方式，輸出維持 40,038 個 token。兩根長條都從零開始。</figcaption>
</figure>

前面 Artificial Analysis 算出 Fable 每題比較貴，為什麼我這張表剛好相反？它讓模型各自解題，每個模型會寫多少字、花多少步都不同。我把用量固定下來，兩者的一般輸入和輸出同價，差別全在那一千多萬個快取 token。換模型連切字方式、快取規則和修改次數都可能變。**不能據此說 Fable 做完這支片只要 5.10 美元，或 mini 花 1.11 美元就能交出同樣的成品。** [[7]](https://platform.claude.com/docs/en/about-claude/pricing) [[8]](https://developers.openai.com/api/docs/models/gpt-5.4-mini)

<details class="av-more">
  <summary>怎麼避免重複計費？</summary>
  <p>如果想自己算，以下依序列出一般輸入、快取讀取、輸出三種 token 數。每項乘以對應的每百萬單價，加起來再除以一百萬。</p>
  <ul>
    <li>盤點到初版：135,430、3,689,984、27,161。</li>
    <li>回覆與查聲線：6,168、691,072、1,843。</li>
    <li>新版旁白與驗片：28,755、6,291,456、11,034。</li>
  </ul>
  <p>我用 Codex 紀錄裡相鄰兩筆累計用量的差值，再和每筆回報的用量核對。快取讀取已包含在輸入裡，推理也已包含在輸出裡。這批紀錄的快取寫入欄位為零，試算沒有另加寫入費。換服務時如果需要付費寫入快取，實際帳單也會變。</p>
  <p>Astra 的長輸入費率看單次請求。這批用量中，最大一筆輸入是 135,675 個 token，低於 272,000 的門檻。不能把整段對話的累計用量拿去套長輸入價。試算統一用標準文字費率，沒有逐筆還原 API 帳單。</p>
</details>

## 跟 Seedance 比，重做一鏡要多少錢？ {#cost}

以前做《BUNNY AWAKENS》，影片和配樂實付 4.65 美元。這回讓 Astra 寫原版動畫程式，光是影片端的 Codex 用量，按牌價就值 7.23 美元。看起來用 Seedance 還便宜些？先看這五秒鐘的變身戲。

<figure class="av-visual av-photo">
  <a href="{{ '/assets/img/ai-video-production-rehearsal/bunny-first-last-frames.jpg' | relative_url }}"><img src="{{ '/assets/img/ai-video-production-rehearsal/bunny-first-last-frames.jpg' | relative_url }}" alt="《BUNNY AWAKENS》變身前後的首幀與尾幀"></a>
  <figcaption>五秒的變身鏡頭。開頭那張用第三版，結尾用第四版。把兩張圖交給影片模型之前，我就已經改了好幾輪。</figcaption>
</figure>

我還得先跟文字模型討論分鏡、改提示詞，再請圖像模型畫角色、場景和首尾幀。翻回《BUNNY AWAKENS》的資料夾，分鏡有兩版，連走路的全身圖都有淘汰稿。另一支《REROLL》光是兩種畫風的前置素材，就有 36 張角色參考圖、2 張風格圖和 14 張分鏡圖。**這是 52 張素材，畫了幾次才留下這些圖，得另查。**

當時有些圖用 Codex 內建生圖，吃的是訂閱額度，OpenRouter 這個代付平台上看不到那筆支出。舊紀錄也沒有把每輪分鏡討論和生圖用量分攤到每支片。這些費用我只能標「未拆分」。史旺姬這邊也有現成的教材和角色參考圖，兩邊還各有配音、剪接、驗片的工時和電腦成本。

下次記帳，我會把分鏡、圖像、影片、聲音、後製分開，連淘汰稿一起記。訂閱工具可以按使用比例分攤月費，或另做一份按量計費的假設，兩份不能相加。**4.65 和 7.23 美元各自只算了其中幾步，還排不出哪支片做起來比較便宜。**

<details class="av-more" markdown="1">
<summary>同一個滑鏟試了四個模型，最便宜的那次只蹲了下去</summary>

我請影片那邊翻舊帳，自己也回頭查了八月做 AI 影片彩排時的逐筆紀錄。同一個工作有時會存兩份，先按工作編號去重，只加總有實付金額的項目。沒有金額的紀錄不當成免費。以下都用美元，價格是當時實付。

我當時給四個模型同一張起始畫面，要角色衝刺、滑鏟穿過雷射，再站起來，鏡頭同時往後退。[四次結果的畫面放在這裡]({{ '/technical/ai-video-production-rehearsal-seedance-workflow/' | relative_url }})。

<figure class="av-box">
  <table class="av-data">
    <thead><tr><th scope="col">模型與輸出尺寸</th><th scope="col">一筆實付</th><th scope="col">每秒約</th></tr></thead>
    <tbody>
      <tr><th scope="row">Seedance 2.5<br>1280 × 720</th><td>1.16523</td><td>0.233</td></tr>
      <tr><th scope="row">Seedance 2.0<br>1280 × 720</th><td>0.76230</td><td>0.152</td></tr>
      <tr><th scope="row">Grok Imagine Video 1.5<br>1280 × 720</th><td>0.71000</td><td>0.142</td></tr>
      <tr><th scope="row">Hailuo 3<br>2560 × 1440</th><td>0.65000</td><td>0.130</td></tr>
    </tbody>
  </table>
  <figcaption>每個模型各送一筆 5 秒的工作，右欄用實付除以指定秒數。Grok 和 Hailuo 的檔案有音軌，兩支 Seedance 沒有。尺寸、聲音條件不同，只比較這四筆支出。</figcaption>
</figure>

Hailuo 最便宜，解析度也最高，角色卻只蹲下就穿過雷射。Grok 讓人摔倒，Seedance 2.0 的角色畫風跑掉。這一輪我選最貴的 Seedance 2.5，因為它做出了我要的動作。**如果把選型也算進來，為了挑出這一鏡，四次合計花了 3.28753 美元。**

</details>

那 4.65 美元怎麼來的？[《BUNNY AWAKENS》預告]({{ '/technical/ai-video-production-rehearsal-seedance-workflow/#bunny' | relative_url }})混用了兩個模型。Seedance 2.5 三筆共 14 秒，花 3.26457 美元。Grok 三筆共 8 秒，花 1.15 美元。六段都用上了，剪接時加了慢動作、定格和片尾，最後交出 30 秒。配樂另外試了三版，共 0.24 美元，**影片和配樂合計約 4.65 美元**。

<details class="av-more" markdown="1">
<summary>《REROLL》重抽兩次，怎麼算出三種每秒成本？</summary>

再看[《REROLL》雙風格短片]({{ '/technical/ai-video-production-rehearsal-seedance-workflow/#reroll' | relative_url }})的卡通版。原訂五段，分別是 15、15、30、15、15 秒。最後一段試到第三次才採用，前兩次各花 3.47643 美元。連同淘汰的兩段，七筆 Seedance 2.5 生成費合計 **27.80181 美元**。

<figure class="av-box">
  <ol class="av-log">
    <li><b>0.232 美元</b><span>每生成一秒。除以七筆指定的 120 秒，連沒用上的也算。</span></li>
    <li><b>0.309 美元</b><span>每採用一秒。除以選進正片的五段共 90 秒，兩次重抽的錢仍算在內。</span></li>
    <li><b>0.298 美元</b><span>每秒成片分攤的生成費。除以交件檔全長 93.3 秒。</span></li>
  </ol>
  <figcaption>單位為美元。三次都用同一筆 27.80181 美元，僅計卡通版七次生成，不含兩版共用的前置測試。90 秒按採用的分鏡長度計，沒有逐格扣掉剪接處的重疊。</figcaption>
</figure>

這裡最容易看走眼。假如每付一次錢都能用，五筆加起來只要 20.84895 美元。最後那 15 秒多試兩次，整支片的生成費就比一次過關多了約三分之一。[之前整理的重抽紀錄]({{ '/technical/ai-video-cost-control/' | relative_url }})也保留了淘汰原因。

擬真版也送了七筆 Seedance 2.5，兩版各有六筆 15 秒、一筆 30 秒，逐筆金額相同。再加上兩版共用的 4 秒 Seedance 2.5 技術測試，總計 27.80181 × 2 ＋ 0.415481，約 **56.02 美元**。

</details>

這次史旺姬的 52.5 秒試片，橫直版都在本機畫，**另外付給影片生成服務的費用是 0 美元**。同一段課換兩種排版，我也不會把它算成做了 105 秒的新教材。

拿黑板動畫去乘動作戲的秒價，算不出我省了多少。下次要改黑板上的百分比，我會留著程式重畫。要讓人衝刺、滑過雷射再站起來，我才會編一筆可以重抽的預算。

## 我已經付錢了，為什麼還得叫 AI 認真一點？ {#quality}

做第一版時，我就說了要維持史旺姬的長相，要有自然的表情、動作和走位。看到成品，我還是忍不住想問，難道還得再補一句「請拿出你的實力」？

這次我真的給了它第二次機會。程式重畫、圖像模型、立體公仔，全試過了。我還是選回原版。光憑這個結果，我沒辦法說 Astra 第一輪故意留了一手。能確定的是，我對「高品質」的期待，跟它交出來的東西差得很遠。

Vals AI 有個例子很有意思。它讓 Astra 重寫文字搜尋工具 ripgrep。評測方藏起來的 1,992 項測試，新程式全過了。偏偏是 Astra 自己另外隨機出題，在 176 個特定情境裡抓到 25 個跟原版不同的結果，還把差異報了出來。[[17]](https://www.vals.ai/blogs/gpt-6-3-astra-evaluation)

我的四版試片也都通過了技術檢查。四支影片每支 252 格，旁白一模一樣，字幕也對得上。可是那張表裡沒有一題問，「你願不願意再看這個人講下一堂課？」

現在再看 OpenAI 那頭躍出海面的鯨魚，我仍然很好奇。他們給了什麼參考資料？試過多少個鏡頭才挑中這一個？有多少畫面在我看到以前就淘汰了？光看發表片，我找不到答案。

回到一開始的問題，Astra 追上 Fable 了嗎？如果要做網站，我會把兩家都放進試用名單。這次動畫由 Astra 主導製作，沒有讓 Fable 跑同一份腳本。光看四支片，我排不出兩家的動畫能力。

如果只是要把教材做成一段能改數字、能換旁白、能排成直式的動畫，這次的 Astra 做到了。至於我原本期待的那種驚豔，**我做了四版，一版都沒等到。**

## 參考資料

查核日為 2026 年 12 月 12 日。四版成績依本人匯出的盲測紀錄，逐一比對了影片檔案指紋。X 貼文以公開嵌入資料及示範影片核對。遊戲的製作次數依作者說明，未取得專案原檔。Artificial Analysis 的三家橫向比較採 Astra 首發報告，Vals AI 採查核當天的總榜。

- **[1]** [OpenAI：GPT-6.3 Astra 發表影片（X）](https://x.com/OpenAI/status/2131466959531442389)
- **[2]** [OpenAI：Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)
- **[3]** [我和 ChatGPT 的原始對話：GPT 影片生成方法](https://chatgpt.com/share/6b1c7e61-0028-83ec-8390-6cc79402157c)
- **[4]** [Artificial Analysis：GPT-6.3 Astra 首發測試摘要（X）](https://x.com/ArtificialAnlys/status/2131467789378683090)
- **[5]** [Artificial Analysis：GPT-6.3 Astra 與 Claude Fable 5.2 的指數、成本和分項測試](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)
- **[6]** [OpenAI：GPT-6.3 Astra 單價與長輸入門檻](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- **[7]** [Anthropic：Claude Fable 5.2 標準費率與快取規則](https://platform.claude.com/docs/en/about-claude/pricing)
- **[8]** [OpenAI：GPT-5.4 mini 標準費率](https://developers.openai.com/api/docs/models/gpt-5.4-mini)

- **[9]** [Vals AI：Vals Index 總榜、費用、耗時與加權方法](https://www.vals.ai/benchmarks/vals_index)
- **[10]** [Vals AI：各模型的分項成績與誤差](https://www.vals.ai/comparison)
- **[11]** [Artificial Analysis：Gemini 4 Neon 和 Carbon 的速度及費率](https://artificialanalysis.ai/articles/gemini-4-neon-intelligence-gain/)
- **[12]** [路透社：引述 The Information 的現金消耗預估](https://www.channelnewsasia.com/business/openai-expects-cash-burn-surge-45-billion-in-2026-information-reports-6597241)
- **[13]** [Fortune：直接詢問 Greg Brockman 接班問題](https://fortune.com/2026/12/08/openai-greg-brockman-leader-in-waiting-ipo-2027-most-likely-simple-business/)
- **[14]** [OpenAI：組織架構及現任執行長](https://openai.com/our-structure/)
- **[15]** [Sam Altman 的 Astra 貼文（X）](https://x.com/sama/status/2131470192236515461)
- **[16]** [Vals AI：同一套 OpenHands 工具下的 Vibe Code Bench v1.1.1](https://www.vals.ai/benchmarks/vibe-code-v1-1-1)
- **[17]** [Vals AI：Astra 五種推理強度、時間成本與程式驗收實例](https://www.vals.ai/blogs/gpt-6-3-astra-evaluation)
- **[18]** [Arena：WebDev 榜與 AutoEval 標記](https://arena.ai/leaderboard/code/webdev)
- **[19]** [Chubby：城市駕駛遊戲試玩（X）](https://x.com/kimmonismus/status/2131522912675156443)
- **[20]** [Chubby：九〇年代風格的 3D 平台遊戲試玩（X）](https://x.com/kimmonismus/status/2131531545668182490)
- **[21]** [AGI ラボ：相撲比賽的慢動作、軌跡和解說（X）](https://x.com/ctgptlb/status/2131508442670227759)
- **[22]** [Artificial Analysis：AA-Robotics v0.1 歷代分數與時間圖（X）](https://x.com/ArtificialAnlys/status/2131542968603668871)
- **[23]** [Artificial Analysis：機械手臂的八項任務與評分方式](https://artificialanalysis.ai/articles/aa-robotics/)
- **[24]** [Claude Code：Agent Teams 的信箱與工作分配](https://code.claude.com/docs/en/agent-teams)
- **[25]** [Vals AI：Gemini 4 Neon 的推理設定與分項成績](https://www.vals.ai/models/google_gemini-4-neon)
