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

第一版看完，我在草稿裡寫「史旺姬嘛，我還是覺得蠻醜的」。負責做影片的 Codex 讀到這裡，居然叫我別刪。

> 我建議保留這句，然後給 Astra 一次雪恥的機會。

好啊。於是我又讓它做了三版。

## 四個史旺姬，你會選誰？ {#takes}

這堂課講的是 AI 怎麼學文字接龍。模型猜「今天天氣真好」，翻開原文，答案卻是「熱」。史旺姬要讓第一次接觸 AI 的人看懂，為什麼黑板上「熱」的長條會變長。

我從[第一集](#film)抽出第 21 秒到第 31.5 秒，四版共用同一段旁白。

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

## 最像史旺姬的是 C，我卻選了 B {#verdict}

看完四版，我留下這句話。

> 硬要選的話我會選B，但就真的只是堪用，不知道OpenAI的宣傳片到底怎麼辦到的

**B 就是我一開始嫌醜的那一版。**

為什麼還選它？我用的是刪去法。看完 A 的向量人物和 D 的立體公仔，我腦子裡只剩一句話，人不像人，鬼不像鬼。尤其是 D，我當時寫下「看起來非常獵奇」。

C 倒是很像漫畫裡的史旺姬，可惜不像動畫。ImageGen 畫了 18 個姿勢，程式再依台詞切換。停在一格看，她最像史旺姬。一按播放，我就明白問題在哪裡。我在審片時寫下「人物看起來不會動，像是靜態的圖片組出來的」。

最後只剩下 B，那個拿著指示棒的二維角色。跟我以前用 Claude Code 畫向量人物的經驗比，這次已經好很多了。可是「比以前好」離「我願意讓她主持一整個系列」，還有一大段距離。

如果你也打算用 AI 做動畫，我會建議先挑一句需要表演的台詞。**別急著做完一整集，先看十秒。** 她說「熱」的時候，觀眾的眼睛會跟著她的手移向黑板，還是忙著看她的手怎麼了？

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>試動畫，先看動作。</strong>單張最像史旺姬的版本，播放後反而被我淘汰。</li>
    <li><strong>選模型，先看要做的工作。</strong>換一套考題，Astra 和 Fable 連誰比較省錢都會對調。網站開發測試裡，三家之中 Gemini 4 Neon 交件最快。</li>
    <li><strong>改稿時，AI 重讀舊資料也要錢。</strong>原片的 Codex 用量按牌價約 7.23 美元。換旁白那一輪占了 44%，大半花在讀取快取。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="本文大綱">
  <span class="article-toc-label">接下來想看哪一段？</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">選模型</span><ol class="article-toc-items">
      <li><a href="#warmth">它怎麼這麼會接話？</a></li>
      <li><a href="#scores">Astra、Fable、Gemini 怎麼選</a></li>
      <li><a href="#trend">多等 40 分鐘值得嗎？</a></li>
      <li><a href="#sam">Sam 的三倍額度賭注</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">看成品</span><ol class="article-toc-items">
      <li><a href="#games">兩款遊戲和一場相撲</a></li>
      <li><a href="#launch">我的 52.5 秒完整試片</a></li>
      <li><a href="#receipt">兩個 Codex 對話怎麼交接</a></li>
      <li><a href="#tokens">改一次要花多少錢？</a></li>
      <li><a href="#quality">還得再叫 AI 認真一點嗎？</a></li>
    </ol></li>
  </ol>
</nav>

## 畫得怎麼樣先放一旁，它倒是很會接話 {#warmth}

有一件事，我對 GPT-6.3 Astra 的印象確實比上一代好。它回話比較幽默，也比較有人味。

我嫌它畫得醜，它竟然叫我把那句留下來，好讓它有機會雪恥。要是它只回「收到，我會改善」，我大概看完就忘了。

我回頭翻 Artificial Analysis 的首發評測，才注意到它連模型怎麼跟人說話都測。這一項叫 AA-PersonalityBench。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

<figure class="av-box">
  <table class="av-data">
    <thead><tr><th scope="col">對話風格</th><th scope="col">GPT-6.2 Astra</th><th scope="col">GPT-6.3 Astra</th></tr></thead>
    <tbody>
      <tr><th scope="row">溫暖度</th><td>第 63</td><td><strong>第 81</strong></td></tr>
      <tr><th scope="row">想像力</th><td>第 59</td><td><strong>第 83</strong></td></tr>
    </tbody>
  </table>
  <figcaption>表中是首發報告的百分位。溫暖度排在第 81 百分位，意思是它的分數高過約八成受測模型。</figcaption>
</figure>

評測把模型名稱遮住，讓其他 AI 比較兩份英文回答。溫暖度合併了友善、幽默、真誠和情緒理解四項特質。想像力看的是創意和開放式思考。[[26]](https://artificialanalysis.ai/methodology/aa-personalitybench)

這跟我用中文聊天的感受方向一致。至於幽默單項進步了多少，光看這張表還不知道。我倒是很清楚它對我的影響。**它說得越像一個準備扳回一城的人，我就越期待按下播放的那一刻。**

## 同樣三家旗艦，換一份考卷就換了冠軍 {#scores}

Artificial Analysis 在 X 上公布的成績，Claude Fable 5.2 以 65 比 64 領先 GPT-6.3 Astra。[[4]](https://x.com/ArtificialAnlys/status/2131467789378683090) 換到 Vals AI，Astra 以 71.74% 比 70.35% 反超。兩份評測都把 Google 的 Gemini 4 Neon 排在這三家裡的第三名。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) [[9]](https://www.vals.ai/benchmarks/vals_index)

<figure class="av-visual">
  <picture>
    <source media="(max-width: 640px)" srcset="{{ '/assets/img/technical/astra-codex-video/ranking-mobile.svg' | relative_url }}" width="400" height="584">
    <img src="{{ '/assets/img/technical/astra-codex-video/ranking.svg' | relative_url }}" alt="Artificial Analysis 綜合指數依序為 Fable 65、Astra 64、Neon 62，每題分別為 26.54、6.13、6.44 美元。Vals Index 依序為 Astra 71.74%、Fable 70.35%、Neon 69.76%，每題分別為 19.70、17.93、7.36 美元。">
  </picture>
  <figcaption>兩邊都按各自的總分排序，金額是各自每題的美元成本。第一組採 Artificial Analysis 標示 12 月 11 日的首發報告，第二組採台灣時間 12 月 12 日查到的 Vals 總榜。兩榜的分數單位和題目都不同。</figcaption>
</figure>

第一套題，Astra 一題 6.13 美元，只有 Fable 的 23%。第二套題換成 Astra 多付 1.77 美元。我會先看兩份考卷各自考什麼，再決定哪個數字能拿來估預算。

Vals 把金融、程式、法律、稅務四類工作，按各產業占美國國內生產毛額（GDP）的比重加權。換成我接案，客戶可不會照這個比例發工作給我。[[9]](https://www.vals.ai/benchmarks/vals_index)

| Vals 分項 | Astra | Fable | Neon |
|:---|---:|---:|---:|
| 操作終端機解題 | **71.72%** | 66.16% | 63.64% |
| 金融分析 | 65.95% | **69.47%** | 68.56% |
| 美國企業稅務研究 | 31.03% | 32.09% | **54.89%** |
{:.av-data.av-trio}

每一列換一個第一名。尤其是 Neon，總榜第三，到了稅務題卻比另外兩家高出二十多個百分點。反過來看，Astra 和 Fable 的總分只差 1.39 個百分點，Vals 標出的誤差各有約一個百分點。我會拿這張表選要試的工具，光憑名次還不敢把客戶的案子交出去。[[10]](https://www.vals.ai/comparison)

假如你有個網站要做，接下來這張表更有用。Vals AI 給每個模型同一套 OpenHands 工具，照一頁以內的需求建網站，再用自動測試驗收功能。[[16]](https://www.vals.ai/benchmarks/vibe-code-v1-1-1)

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

**Astra 用 Max 比 Fable 用 High 多了 1.70 個百分點。同一個 Astra，從 High 調到 Max 卻差了 11.1 個百分點。** Neon 用的是 xHigh。各家的推理強度沒有統一尺度，這張表能比較的是三種設定下的結果。[[17]](https://www.vals.ai/blogs/gpt-6-3-astra-evaluation) [[25]](https://www.vals.ai/models/google_gemini-4-neon)

兩家相差的 1.70 個百分點，小於 Vals 列出的兩個誤差值（±2.62 和 ±3.25 個百分點）。Astra 每題比 Fable 少花 6.12 美元，卻得多等二十幾分鐘。[[10]](https://www.vals.ai/comparison)

這給我一個選法。還在跟客戶來回確認畫面時，我會先試 Neon。需求已經定了，漏掉一個功能就得重做，我會拿最容易出錯的那條需求，讓 Astra 和 Fable 各做一次，再決定用誰。

<details class="av-more" markdown="1">
<summary>為什麼別張程式榜又是 Gemini 領先？</summary>

Artificial Analysis 把負責寫程式的模型和操作檔案、執行指令的工具配在一起測。這張程式代理榜（Coding Agent Index），Gemini 4 Neon 搭 Antigravity CLI 得 59 分，Fable 5.2 搭 Claude Code 是 58 分，Astra 搭 Codex 是 55 分。換工具也可能影響結果，很難把差距全算在模型頭上。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

我也去看了 Arena 的網頁開發榜。Astra（Max）出現在榜首位置，旁邊卻多了一個小標記 **AutoEval**，代表自動評估。我不會把它寫成「真人票選第一名」。[[18]](https://arena.ai/leaderboard/code/webdev)

</details>

## 給 AI 更多時間，能換到什麼？ {#trend}

我做四版影片時，Codex 一直用 Medium（中等）推理強度。開到最高的 Max，史旺姬會比較好看嗎？我沒做這組對照。

Vals AI 把 Astra 從 High 調到 Max，綜合評測平均每題從 16.8 分鐘拉長到 56.6 分鐘，多花 14.39 美元。做網站的成績進步了一大截，但在測過的 21 項評測裡，有 12 項的差距不超過兩個百分點。[[17]](https://www.vals.ai/blogs/gpt-6-3-astra-evaluation)

我會把多出來的 40 分鐘留給「錯一次就得整批重做」的工作。畫風還沒定的時候，我寧願早點看到那十秒，趁還來得及，換個做法。

<details class="av-more" markdown="1">
<summary>從輸出單價到限時推理，為什麼多想不一定比較划算？</summary>

從 GPT-6.2 到 6.3，Astra 在 Artificial Analysis 綜合指數多了 2 分，每題只多用約四千個輸出單位（token）。Fable 5.2 領先 6.3 一分，每題平均卻多輸出約 23 萬個 token。兩家一般文字輸出每百萬個 token 都是 40 美元。把這 23 萬個按牌價換算，約 9.20 美元，還不到每題價差 20.41 美元的一半。其餘差額要拆開看輸入、快取等費用，單看輸出量算不出來。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

Google 走了另一條路。從 Gemini 4 Carbon（high）到 Neon（xhigh），每百萬個輸出 token 從 20 美元降到 15 美元，輸出速度也從每秒約 57 個提高到 110 個。Artificial Analysis 按 Carbon 原價計算，兩代的平均每題費用從 7.76 降到 6.44 美元。[[11]](https://artificialanalysis.ai/articles/gemini-4-neon-intelligence-gain/)

還有一種玩法，乾脆告訴它「明天早上交」。一般模式可以指定推理強度。換成 persistent，則是給模型一個截止時間，讓它在期限內反覆嘗試。[[2]](https://openai.com/index/introducing-gpt-6-3-astra/) Artificial Analysis 沿用各項測試原本的時限，通常短於 24 小時。這批數字看不出把時間用到上限會怎樣。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

在 FrontierCode-AA 2.0 程式測試裡，Codex 搭 GPT-6.3 Astra，從一般推理設定的最高檔 max 換成 persistent，分數從 **45 升到 48**。同一項測試，Claude Code 搭 Claude Fable 5.2 是 49。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

在要操作終端機解科學問題的 Terminal-Bench-Science 0.1，GPT-6.3 Astra 從 max 的 **83% 降到 persistent 的 79%**。同一份報告裡，綜合指數從 max 的 64 降到 persistent 的 63，跑一題花的錢約為 max 的三倍。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

還有一項退步值得留意。AA-Omniscience 測的是碰上不會的題目，模型願不願意說不知道。GPT-6.3 Astra 比上一代更常猜，這項測試的幻覺率從 59% 升到 64%。這個比例只適用於該測試，不能解讀成平常每問一百題就錯六十四題。[[5]](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)

</details>

## Sam Altman 說「We are so back」，這回能留住誰？ {#sam}

看到 OpenAI 今年預計消耗 450 億美元現金的報導，又讀到《財星》追問共同創辦人 Greg Brockman 上市前會不會換執行長，我也想過，這會是 Sam 的最後一搏嗎？[[12]](https://www.channelnewsasia.com/business/openai-expects-cash-burn-surge-45-billion-in-2026-information-reports-6597241)

不過，現金消耗是路透社引述《The Information》的全年預估，Brockman 沒正面回答接班問題。截至 12 月 12 日，OpenAI 官網仍列 Sam Altman 為執行長。我沒找到董事會決定換人的證據。[[13]](https://fortune.com/2026/12/08/openai-greg-brockman-leader-in-waiting-ipo-2027-most-likely-simple-business/) [[14]](https://openai.com/our-structure/)

到了台灣時間 12 月 12 日凌晨，Sam 自己發文，先請大家原諒上一個模型，接著說「We are so back.」還特別提到，這次的發表影片是 Astra 自己做的。[[15]](https://x.com/sama/status/2131470192236515461)

<figure class="av-visual av-photo">
  <a href="{{ '/assets/img/technical/astra-codex-video/sam-altman.jpg' | relative_url }}"><img src="{{ '/assets/img/technical/astra-codex-video/sam-altman.jpg' | relative_url }}" alt="Sam Altman 請大家原諒上一代模型，稱 Astra 自己做了發表影片，配圖是雨中的紅色賽車。"></a>
  <figcaption>Sam Altman 的 X 公開嵌入貼文截圖，台灣時間 12 月 12 日凌晨。<a href="https://x.com/sama/status/2131470192236515461">看原文與影片</a></figcaption>
</figure>

我更在意發表文裡另一個決定。OpenAI 宣布 ChatGPT Plus、Pro 和 Business 用戶能用的 Astra 額度提高到上一代的三倍。[[2]](https://openai.com/index/introducing-gpt-6-3-astra/) 我會把它看成一場賭注。讓人多試幾次，能不能讓原本只問「影片怎麼做」的人，下個月還願意付錢，回來做第二集？

## 別人拿 Astra 做遊戲，我最想學的卻是相撲解說 {#games}

看 Chubby（@kimmonismus）貼的第一段遊戲錄影，我建議直接拉到一分半。車子開過一整排棕櫚樹，接著鏡頭跟著人走到沙灘。原來路邊的風景真的走得進去。[[19]](https://x.com/kimmonismus/status/2131522912675156443)

<figure class="av-visual">
  <div class="av-team">
    <a href="https://x.com/kimmonismus/status/2131522912675156443"><img src="{{ '/assets/img/technical/astra-codex-video/chubby-city.jpg' | relative_url }}" alt="黃色跑車駛過雨後的街頭，左下角的小地圖顯示街道。"></a>
    <a href="https://x.com/kimmonismus/status/2131531545668182490"><img src="{{ '/assets/img/technical/astra-codex-video/chubby-islands.jpg' | relative_url }}" alt="橘色小角色跳往下一座浮島，前方有一棵紅樹和一排寶石。"></a>
  </div>
  <figcaption>Chubby 的兩段試玩錄影。城市駕駛取自第 25 秒，浮島冒險取自第 73 秒。點各張圖可到 X 看原片。</figcaption>
</figure>

作者說，第一款是他要求的《俠盜獵車手》風格遊戲，給一次提示，再追加一次要求。35 個立體模型都是用 Python 控制 Blender 從頭建的，再用 Three.js 把場景放進瀏覽器。第二款換成九〇年代《Spyro》風格的平台遊戲。車道變成浮島，路標換成寶石，連在空中往哪裡跳都看得出來。他說這次只下了一次提示。[[19]](https://x.com/kimmonismus/status/2131522912675156443) [[20]](https://x.com/kimmonismus/status/2131531545668182490)

錄影裡看得到角色跑動、跳躍、穿過傳送門。至於用了幾次提示、建了多少模型，是作者自己的說法。我沒拿到他的專案核對。人只說了一次，電腦中間可能已經改過好幾輪。

再看日本的 AGI ラボ。這次先有影片，交給 Astra 的工作是講解一場相撲比賽。我會建議把這段 59 秒的示範停在**第 35 秒**。[[21]](https://x.com/ctgptlb/status/2131508442670227759)

<figure class="av-visual">
  <a href="https://x.com/ctgptlb/status/2131508442670227759"><img src="{{ '/assets/img/technical/astra-codex-video/agi-sumo.jpg' | relative_url }}" alt="相撲慢動作旁有斜上方和正上方的兩張軌跡圖，下方時間軸標出換步等動作。"></a>
  <figcaption>AGI ラボ 示範截圖。左上角以四分之一速度重播，右邊用兩個角度畫相對位置，下方把換步、投技和解說標在同一條時間軸上。點圖看原片。</figcaption>
</figure>

字幕說，力士換了一下腳步，重新穩住身體。如果剛才只顧著看兩個人怎麼扭在一起，現在倒回去，只看腳。這就是我想在教材裡做到的效果。

作者說，取得影片和剪輯也都交給 Astra。OpenAI 自己則示範過，讓模型看一段 AI 生成的網球比賽，配合擊球聲，從單一機位重建球的立體路徑。[[2]](https://openai.com/index/introducing-gpt-6-3-astra/) 相撲片右側標的是「模式圖」，我沒看到拿場上實測座標比對的資料。拿它幫觀眾看懂換步，跟拿它判斷誰先出界，對精度的要求差很多。

<details class="av-more" markdown="1">
<summary>從看懂動作到控制機械手臂，96 分代表什麼？</summary>

那如果 Astra 得自己動手呢？Artificial Analysis 讓模型控制一支實體機械手臂，試著倒飲料、收積木。初版共八項桌上任務，事先不給解題示範。完成拿 100 分，做到一半也可能拿到部分分數。[[23]](https://artificialanalysis.ai/articles/aa-robotics/)

<figure class="av-visual av-photo">
  <a href="https://x.com/ArtificialAnlys/status/2131542968603668871"><img src="{{ '/assets/img/technical/astra-codex-video/aa-robotics.jpg' | relative_url }}" alt="AA-Robotics 圖中，Astra 三代的平均成績從 69、79 升至 96，平均時間從約 30 分鐘縮到約 22 分鐘。"></a>
  <figcaption>Artificial Analysis 的 AA-Robotics v0.1 動畫第 44 秒。越往左越快，越往上分數越高。圖上的 Google 模型沒有 Gemini 4 Neon，不能拿來補前面三家同場的成績。</figcaption>
</figure>

沿著紫色箭頭看，14 週之內，GPT-6 Astra、6.2、6.3 的平均分數從 **69 到 79，再到 96**。從圖上估讀，6.3 每題約 22 分鐘，Fable 5.2 約 41 分鐘、75 分。96 分不等於倒一百杯水、成功九十六杯。[[22]](https://x.com/ArtificialAnlys/status/2131542968603668871) [[23]](https://artificialanalysis.ai/articles/aa-robotics/)

</details>

## 52.5 秒的完整試片，最後請看窗外 {#launch}

我把 OpenAI 的[發表影片](https://x.com/OpenAI/status/2131466959531442389)丟給 ChatGPT，問怎麼做出這樣的效果。它建議先用 Remotion 試做 30 秒，之後再加 Blender。這是我當時拿到的建議，官方沒在片中公開完整製程。[[1]](https://x.com/OpenAI/status/2131466959531442389) [[3]](https://chatgpt.com/share/6b1c7e61-0028-83ec-8390-6cc79402157c)

我的題目來自[給一般人看的 AI 教材]({{ '/education/ai/learn/ai-basics/' | relative_url }})。我想讓觀眾先在心裡接一個字，再看到模型的答案。這是《給一般人的 AI 動畫教室》第一集〈AI 到底怎麼學會說話？〉，開頭讓你選的 B 就從這裡截出來。

<figure id="film">
  <video class="av-film" controls playsinline preload="none" width="1280" height="720" aria-label="AI 到底怎麼學會說話？橫式試片" poster="{{ '/assets/img/technical/astra-codex-video/wide.jpg' | relative_url }}" src="{{ '/assets/img/technical/astra-codex-video/wide.mp4' | relative_url }}">
    <track kind="captions" label="繁體中文" srclang="zh-TW" src="{{ '/assets/img/technical/astra-codex-video/lesson.vtt' | relative_url }}">
  </video>
  <figcaption>橫式試片，52.5 秒。片頭沿用舊名「史旺姬的 AI 動畫教室」，注意第 23 秒黑板上的「熱」，再看第 30 秒那根長條怎麼變。最後五秒，留意黑板上的窗戶。<a href="{{ '/assets/img/technical/astra-codex-video/wide.mp4' | relative_url }}">另開影片</a></figcaption>
</figure>

<details class="av-more">
  <summary>看手機直式版，對照黑板和手勢的位置</summary>
  <video class="av-film av-tall" controls playsinline preload="none" width="720" height="1280" aria-label="AI 到底怎麼學會說話？直式試片" poster="{{ '/assets/img/technical/astra-codex-video/tall.jpg' | relative_url }}" src="{{ '/assets/img/technical/astra-codex-video/tall.mp4' | relative_url }}">
    <track kind="captions" label="繁體中文" srclang="zh-TW" src="{{ '/assets/img/technical/astra-codex-video/lesson.vtt' | relative_url }}">
  </video>
  <a href="{{ '/assets/img/technical/astra-codex-video/tall.mp4' | relative_url }}">另開直式影片</a>
</details>

看完影片，我想問一個沒學過 AI 的人，「模型把『好』猜成最可能的答案，你敢不敢就這樣出門，不帶傘？」

如果他能說出「我還沒看窗外」，這 52.5 秒就教到我想教的事了。

教這個觀念，程式動畫有個優點。你想讓觀眾多猜兩秒，就能把答案晚兩秒揭曉。改一根長條的長度，也不用賭模型下一次能不能畫回同一張臉。

<figure class="av-visual">
  <div class="av-team">
    <img src="{{ '/assets/img/technical/astra-codex-video/board-23.jpg' | relative_url }}" alt="第 23 秒，黑板上熱的機率只有 20%。">
    <img src="{{ '/assets/img/technical/astra-codex-video/board-30.jpg' | relative_url }}" alt="第 30 秒，熱的長條變長。">
  </div>
  <figcaption>同一支試片的第 23 秒和第 30 秒。盯著「熱」看，這就是我想讓觀眾看懂的那一步。</figcaption>
</figure>

<details class="av-more" markdown="1">
<summary>黑板上的 20% 怎麼來的？</summary>

「好」、「熱」、「冷」都接得上。65%、20%、15% 是教學示意值。揭曉原文是「熱」之後，程式把「熱」那根長條畫長，示意模型依照預測和原文的差距調整內部參數。實際訓練一次要處理的文字片段和數值遠比畫面上多。

回答時把選出的文字接回句尾，改變的是下一輪能讀到的內容。這跟訓練時調整參數是兩件事。[教材裡可以自己玩一次文字接龍]({{ '/education/ai/learn/ai-basics/llm/' | relative_url }})。

</details>

## 兩個 Codex 對話，怎麼知道對方真的改了？ {#receipt}

我把工作分給兩個 Codex 對話（session），各自開在不同的專案（repo）。一邊管「這堂課要教什麼」，另一邊管「怎麼讓史旺姬演出來」。

<figure class="av-box">
  <div class="av-team">
    <div><strong>網站端　swanky.github.io</strong>選教材、找圖、整理品牌規範。保留原文，收到試片後把成品放回文章。</div>
    <div><strong>影片端　swanky-ai-video</strong>讀入指定素材，拆旁白、畫角色、輸出兩種尺寸，記錄每次檢查的結果。</div>
  </div>
  <figcaption>網站端交出教材與角色參考圖，影片端交回成品、字幕和檢查紀錄。</figcaption>
</figure>

我不想一直切視窗貼提示詞，於是請網站端直接告訴影片端，系列叫《給一般人的 AI 動畫教室》。對方一字不差地回覆了系列名稱。打開影片，左上角還是「史旺姬的 AI 動畫教室」。

反過來，影片端想把四版結果送回來，連試三次都沒成功。最後靠一份兩邊都能讀的交接紀錄，才把四支影片跟我的評語一一對上。

下次我會請對方回傳改完的第一格。改片名這件事，一張截圖比一整段「已經理解」有用。

<details class="av-more" markdown="1">
<summary>跨專案協作時，我怎麼分手冊、傳訊和確認收件？</summary>

我的兩個專案都用 `AGENTS.md` 寫工作規則，再把可重複使用的操作步驟寫成 Skill。網站把正本放在 `.agents/skills/`，同步副本給 Claude Code。影片專案反過來，正本放在 `.claude/skills/`，Codex 的入口只負責指路。[網站這邊的同步做法]({{ '/technical/shared-agent-context-agents-md-skills/' | relative_url }})也寫過一篇。

第一次直接送，系統回了 `already has an active writer`。另一個程序正在用那個對話。後來改用我這台電腦上 Codex CLI 0.177.1 的 `queue` 指令，把訊息排進指定對話。

下面是縮短過的例子，請把尖括號連同裡面的字換成目標對話 ID。

~~~sh
codex queue --thread "<目標對話 ID>" --message "請回覆系列名稱、哪支只是試片，以及目前可看的檔案。"
~~~

我原本期待的體驗比較像 Claude Code 的 Agent Teams，每位成員有自己的收件匣。[[24]](https://code.claude.com/docs/en/agent-teams) 我這次開的是兩個獨立對話。排隊指令只能證明訊息排進去了，要確認收件，可以讓對方回覆只有讀過這則訊息才知道的內容。

</details>

## 原片估了 7.23 美元，怎麼換個聲音就占了四成？ {#tokens}

原版用程式在電腦上畫，沒另付影片生成費。第一版旁白不太自然，我請它換成《金瓶梅》專案用過的台灣華語聲線。換了聲音，角色嘴巴每一格要張多大也得跟著重算。最後片長一秒都沒變。

我把影片端從開工到換好聲音的 Codex 用量分成三個階段，按 Astra 的 API 牌價試算，合計約 **7.23 美元**。其中換旁白、重算和驗片就占了 **3.19 美元，約 44%**。

為什麼改一次這麼貴？對話長了，Codex 還得反覆讀前面的對話、程式和檢查結果。這 3.19 美元裡，光是讀取已經存過的內容（快取）就占了 **2.52 美元**。拿這筆錢去估配音行情，會差得很遠。

這是原片的程式助手用量估價，我沒另外收到這張帳單。網站端選題、後來追加的三版、人力和設備都沒算。

有趣的是，同一批用量套上 Fable 的牌價，估計是 **5.10 美元**。兩家的一般輸入和輸出同價，差別全在快取讀取單價。這次有 98.43% 的輸入命中快取，Fable 讀取快取只收 Astra 的一半。實際換模型做一次，用量也會變。

<details class="av-more" markdown="1">
<summary>用 121 筆紀錄重算一次，為什麼完全沒快取會變成 88.34 美元？</summary>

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

token 是模型處理文字的計量單位。Artificial Analysis 讓各家模型自己解題，寫多少字、花多少步都不同。這裡只換單價，沒讓另兩個模型做片。換模型連切字方式、快取規則和修改次數都可能變。[[7]](https://platform.claude.com/docs/en/about-claude/pricing) [[8]](https://developers.openai.com/api/docs/models/gpt-5.4-mini)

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

輸入共 10,842,865 個 token，其中 10,672,512 個命中快取，占 98.43%。扣掉這部分，一般輸入剩 170,353 個。輸出共 40,038 個，已含推理用量。

套用 Astra 的單價，算式是（170,353 × 8 ＋ 10,672,512 × 0.40 ＋ 40,038 × 40）÷ 1,000,000，得到 7.2333488 美元。若相同的輸入全按一般價計，結果會是 **88.34 美元**。這是假設完全沒命中快取的對照，並非實際省下來的金額。[[6]](https://developers.openai.com/api/docs/models/gpt-6.3-astra)

<figure class="av-visual">
  <picture>
    <source media="(max-width: 640px)" srcset="{{ '/assets/img/technical/astra-codex-video/cache-mobile.svg' | relative_url }}" width="400" height="286">
    <img src="{{ '/assets/img/technical/astra-codex-video/cache.svg' | relative_url }}" alt="相同用量，按實際快取比例估算 7.23 美元，全部輸入按一般價估算 88.34 美元。">
  </picture>
  <figcaption>只改輸入計價方式，輸出維持 40,038 個 token。兩根長條都從零開始。</figcaption>
</figure>

<p>如果想自己算，以下依序列出一般輸入、快取讀取、輸出三種 token 數。每項乘以對應的每百萬單價，加起來再除以一百萬。</p>
  <ul>
    <li>盤點到初版：135,430、3,689,984、27,161。</li>
    <li>回覆與查聲線：6,168、691,072、1,843。</li>
    <li>新版旁白與驗片：28,755、6,291,456、11,034。</li>
  </ul>
  <p>我用 Codex 紀錄裡相鄰兩筆累計用量的差值，再和每筆回報的用量核對。快取讀取已包含在輸入裡，推理也已包含在輸出裡。這批紀錄的快取寫入欄位為零，試算沒有另加寫入費。換服務時如果需要付費寫入快取，實際帳單也會變。</p>
  <p>Astra 的長輸入費率看單次請求。這批用量中，最大一筆輸入是 135,675 個 token，低於 272,000 的門檻。不能把整段對話的累計用量拿去套長輸入價。試算統一用標準文字費率，沒有逐筆還原 API 帳單。</p>

</details>

### Seedance 的帳單上，少了哪些錢？ {#cost}

[《BUNNY AWAKENS》]({{ '/technical/ai-video-production-rehearsal-seedance-workflow/#bunny' | relative_url }})的 4.65 美元只含 Seedance、Grok 六段影片和三版配樂。光是一個五秒的變身鏡頭，開頭那張圖就畫到第三版，結尾畫到第四版。跟文字模型討論劇本、分鏡和提示詞，再用圖像模型試角色、場景和首尾幀，這些成本當時沒逐片分攤。拿 4.65 美元跟這次的 7.23 美元比，兩邊都漏了一截。

<details class="av-more" markdown="1">
<summary>同一個滑鏟，最便宜的模型只蹲了下去</summary>

以下是我八月做同一個五秒鏡頭時，四次生成實付的美元金額。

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

重抽也會改變單價。[《REROLL》卡通版]({{ '/technical/ai-video-production-rehearsal-seedance-workflow/#reroll' | relative_url }})最後 15 秒試到第三次才採用。兩個淘汰版本各花 3.47643 美元，整支片的影片生成費從一次就成功的 20.85 美元，增加到 27.80 美元。

</details>

下次估價，我會把企劃分鏡、生圖、影片、聲音和後製分開，**淘汰稿和人工修改的時間也算進去**。真正影響我選工具的是，客戶說「這裡換一下」的時候，有多少東西得跟著重做。

## 我已經付錢了，為什麼還得叫 AI 認真一點？ {#quality}

做第一版時，我就說了要維持史旺姬的長相，要有自然的表情、動作和走位。看到成品，我還是忍不住想問，難道還得再補一句「請拿出你的實力」？

更讓我傻眼的是，它讀過我的批評，還主動提議要雪恥。我真的以為它這回要讓我刮目相看。等到四支影片排在一起，我只想問，**都知道我嫌哪裡不好了，怎麼還有辦法做成這樣？**

現在再看 OpenAI 那頭躍出海面的鯨魚，我仍然很好奇。他們給了什麼參考資料？試過多少個鏡頭才挑中這一個？有多少畫面在我看到以前就淘汰了？光看發表片，我找不到答案。

回到一開始的問題，Astra 追上 Fable 了嗎？要做網站，我會把兩家都放進試用名單。這次沒讓 Fable 做同一支動畫，誰比較會畫角色，我還不知道。

我知道的是，下一集如果要改黑板、換旁白、排直式畫面，我還會找 Astra。至於主持人，等到它能演好那十秒，我才會把整集交給它。

這次最讓我刮目相看的，居然是它叫我別刪掉那句嫌它醜的話。

## 參考資料

查核日為 2026 年 12 月 12 日。X 貼文以公開嵌入資料及示範影片核對。遊戲的製作次數依作者說明，未取得專案原檔。Artificial Analysis 的三家橫向比較採 Astra 首發報告，Vals AI 採查核當天的總榜。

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
- **[26]** [Artificial Analysis：AA-PersonalityBench 的盲評方式、溫暖度與想像力指標](https://artificialanalysis.ai/methodology/aa-personalitybench)
