---
title: "「八成會贏」的人落後 173 票：我拿 22 個縣市長開票結果，替預測市場打了分數"
seo_title: "Polymarket 預測台灣 2026 九合一選舉準嗎？22 縣市開票結果對照、Brier 分數教學與預測市場運作原理"
date: 2026-11-29
last_modified_at: 2026-12-19
published: true
categories: [technical]
tags: [web3, polymarket, prediction-market, blockchain, oracle, uma, brier-score]
layout: article
cover_image: /assets/img/linkedin/taiwan-election-polymarket-scorecard.jpg
cover_alt: "開票之夜的舞台上，史旺姬拿著麥克風，指向一面台灣形狀的發光看板；身旁的螢幕跳著一條金色的價格線，前景有票匭、圈選章和一台抱著計票板的小機器人。開票情境示意圖。"
hero_image: true
use_glightbox: true
cta_context: web3
extra_css: |
  .post-content .pm-wrap { overflow-x: auto; margin: 20px 0; border: 1px solid #E6E1D6; border-radius: 12px; background: #fff; }
  .post-content .pm-table { min-width: 620px; width: 100%; border-collapse: collapse; font-size: 0.92em; margin: 0; }
  .post-content .pm-table caption { caption-side: top; text-align: left; color: #5F5B53; font-size: 0.92em; padding: 10px 14px 8px; }
  .post-content .pm-table th { background: #FBF3DC; border-bottom: 3px solid #E5A300; text-align: left; padding: 9px 10px; line-height: 1.3; }
  .post-content .pm-table td { border-bottom: 1px solid #EEE9DD; padding: 8px 10px; vertical-align: top; line-height: 1.5; }
  .post-content .pm-table tbody tr:nth-child(even) td { background: #FDFAF3; }
  .post-content .pm-table .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .post-content .pm-miss { color: #C2452D; font-weight: 800; }
  .post-content .pm-hit { color: #2E8B57; font-weight: 800; }
  .post-content .pm-fold { border: 1px solid #E6E1D6; border-radius: 12px; background: #FDFAF3; padding: 10px 16px; margin: 18px 0; }
  .post-content .pm-fold summary { cursor: pointer; font-weight: 800; color: #8A5D00; }
  .post-content .pm-fold .pm-wrap { margin: 12px 0 6px; }
  .post-content .pm-note { border-left: 4px solid #E5A300; background: #FDFAF3; padding: 12px 16px; margin: 18px 0; border-radius: 0 10px 10px 0; color: #4A463F; }
  .post-content .pm-warn { border-left: 4px solid #C2452D; background: #FDF4F1; padding: 12px 16px; margin: 18px 0; border-radius: 0 10px 10px 0; color: #4A463F; }
  .post-content .pm-formula { text-align: center; font-size: 1.15em; margin: 18px 0; padding: 12px; background: #FDFAF3; border-radius: 10px; font-family: Georgia, "Times New Roman", serif; }
  .post-content .pm-calc { border: 1px solid #E6E1D6; border-radius: 12px; background: #fff; padding: 16px; margin: 20px 0; }
  .post-content .pm-calc label { display: block; font-weight: 700; margin-bottom: 6px; }
  .post-content .pm-calc input[type=range] { width: 100%; accent-color: #E5A300; }
  .post-content .pm-calc-out { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px; }
  .post-content .pm-calc-out div { border-radius: 10px; padding: 10px 12px; background: #FDFAF3; }
  .post-content .pm-calc-out strong { display: block; font-size: 1.5em; font-variant-numeric: tabular-nums; }
  .post-content .pm-duo { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 18px 0; }
  .post-content .pm-duo div { border: 1px solid #E6E1D6; border-radius: 12px; background: #fff; padding: 14px 16px; }
  .post-content .pm-duo strong { display: block; font-size: 1.6em; font-variant-numeric: tabular-nums; margin: 4px 0; }
  .post-content .pm-duo span { color: #5F5B53; font-size: 0.92em; }
  @media (max-width: 600px) { .post-content .pm-duo { grid-template-columns: 1fr; } }
  @media (max-width: 600px) { .post-content .pm-table caption { width: calc(100vw - 96px); } }
  @media (max-width: 600px) { .post-content .pm-table caption::after { content: "（表格可以左右滑動）"; display: block; color: #8A5D00; font-weight: 700; margin-top: 4px; } }
related_posts:
  - oracle-architecture-risks
  - x402-agent-commerce-field-guide
  - ai-agent-wallet-permission-boundaries
description: "拿 2026 九合一 22 個縣市長的開票結果，對照預測市場 Polymarket 投票日早上的價格：中了幾個、分數怎麼算、差 173 票時誰說了算。"
keywords: Polymarket, 預測市場, 九合一選舉, 2026 縣市長選舉, Brier Score, 布萊爾分數, 群眾智慧, UMA, 樂觀預言機, 選罷法, 史旺基, Swanky Studio
---

雲林縣長的票開完，第一名和第二名差 173 票。大約 36 萬張有效票裡的 173 張。[[1]](https://news.ltn.com.tw/news/politics/breakingnews/5656721)[[2]](https://www.businessweekly.com.tw/focus/blog/3023669)

投票日早上八點，投票所剛開門。在一個叫 Polymarket 的預測市場上，「張嘉郡會當選雲林縣長嗎」這道題的價格是 82 美分，意思是出錢的人合起來認為張嘉郡大約有八成會贏。後來落後 173 票的，就是這一位。

開票隔天早上，這道題在那個市場上還沒結案。有人提了答案，有人押錢反對。選票已經數完，市場還在等。

回頭看投票日早上八點：這個市場在 22 個縣市各有一位最看好的人，其中 19 位開票第一名。

<div class="pm-note" id="recount">
<strong>2026 年 12 月 19 日補記｜重新計票後，還是 22 題中 19 題。</strong>
<a href="https://web.cec.gov.tw/central/article/66717">中選會 12 月 18 日依兩地法院重新計票結果更正票數</a>。雲林劉建國領先張嘉郡的差距從 173 票縮到 <strong>150 票</strong>，花蓮游淑貞領先張峻的差距從 357 票縮到 <strong>238 票</strong>。兩縣當選人都沒變。下文保留 11 月 29 日的開票數字，方便對照<a href="#recount-detail">重計後的票數</a>。
</div>

22 題中 19 題，算準還是不準？八成把握的事沒發生，該扣幾分？這篇不談誰該當選。我想做的是拿這次開票當考卷，把一個預測工具從頭到尾驗一遍，順便把它怎麼運作講清楚。

<div class="pm-warn">
<strong>先講在前面：這篇是事後驗證，不是下注教學。</strong>在台灣，透過網路拿選舉結果賭財物，觸犯《選罷法》。文中的價格是這個平台對外公開的紀錄，我在投票結束、開票完成之後才整理。法律那一段在<a href="#law">後面</a>有完整說明。
</div>

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>成績單</strong>：投票日早上八點，市場在 22 個縣市各有一位最看好的人，其中 19 位開票第一名。沒中的是雲林、台中、新北，全都落在最後得票率差距不到 4 個百分點的五個縣市裡。</li>
    <li><strong>命中率不夠用，要算分數</strong>：用檢驗氣象預報的 Brier 分數算，這次是 0.110（越低越好，每題都說五五波是 0.25）。但對同一批人「每題一律說八成」這種偷懶做法也有 0.122，兩者差得不多。</li>
    <li><strong>區塊鏈保證的是帳，不是答案</strong>：它能證明成交紀錄沒被改，不能證明價格是對的。「誰贏」由另一套規則認定：先有人押保證金提答案，有人反對才往上升級。11 月 29 日早上擷取資料時，雲林那一題已經有人反對。</li>
    <li><strong>帶得走的是方法</strong>：預測用機率說、事前留紀錄、事後算分數。這三件事不需要下注。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">對答案</span><ol class="article-toc-items">
      <li><a href="#scorecard">成績單：22 個縣市</a></li>
      <li><a href="#what">一道是非題，怎麼變成機率</a></li>
      <li><a href="#poll">勝率不是得票率</a></li>
      <li><a href="#brier">命中率不夠用，要算 Brier 分數</a></li>
      <li><a href="#misses">五個最接近的縣市，錯了三個</a></li>
      <li><a href="#night">開票夜：價格什麼時候轉向</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">拆開機器</span><ol class="article-toc-items">
      <li><a href="#volume">畫面上的價格和交易量，各是什麼</a></li>
      <li><a href="#chain">區塊鏈保證了什麼，沒保證什麼</a></li>
      <li><a href="#resolve">差 173 票的時候，誰說了算</a></li>
      <li><a href="#tie">同一晚，兩張合約，平手怎麼算</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">界線與用法</span><ol class="article-toc-items">
      <li><a href="#law">在台灣，這是拿來看的，不是拿來玩的</a></li>
      <li><a href="#limits">這份驗證的限制</a></li>
      <li><a href="#use">不碰錢也能用的部分</a></li>
    </ol></li>
  </ol>
</nav>

## 成績單：22 個縣市 {#scorecard}

先用一句話交代這個工具，細節後面再拆。預測市場把一件事寫成一道是非題，例如「某某會當選雲林縣長嗎」，讓人買賣「會」和「不會」。最後答對的那一邊每份換回 1 美元，答錯的歸零。所以「會」賣 80 美分，可以讀成：出錢的人合起來認為，這件事大約有八成會發生。

對答案之前，先把規則寫死，免得事後挑對自己有利的算法。

<div class="pm-note">
<strong>我怎麼對答案</strong><br>
1. <strong>範圍</strong>：22 個縣市長選舉全部算，不挑。<br>
2. <strong>一個縣市只算一題</strong>：市場上有列名的候選人裡，取當時價格最高的那位，當成市場的答案。題目是「這個人最後有沒有開票第一名」，有記 1，沒有記 0。<br>
3. <strong>取價時間</strong>：投票日（11 月 28 日）早上 8 點整（台北時間），投票所剛開門。開票後的價格不能算預測。<br>
4. <strong>答案</strong>：中選會的開票結果，票數引自媒體依中選會資料整理的全表。<a href="https://www.businessweekly.com.tw/focus/blog/3023669" target="_blank" rel="noopener">[2]</a><a href="https://vote.cec.gov.tw/" target="_blank" rel="noopener">[3]</a>開票在 11 月 29 日凌晨 0 點 10 分完成。成績單以當時的票數及名次計算。<a href="https://www.cna.com.tw/news/aipl/202611290013.aspx" target="_blank" rel="noopener">[4]</a><br>
5. <strong>不做的事</strong>：不把同一場選舉的兩位候選人重複計分，也不拿「哪個政黨席次最多」這種和各縣市連動的題目湊題數。
</div>

價格取自 Polymarket 公開的歷史價格紀錄，每 10 分鐘一筆，我取 11 月 28 日早上 8 點以前最近的那一筆。[[5]](https://web.archive.org/web/20261103220854/https://docs.polymarket.com/market-data/overview)題目的規則、結案狀態和交易量，是 11 月 29 日早上 8 點 25 分另外擷取的。

這份紀錄的時間對不對，我有一個獨立的對照：投票日上午九點半左右，我請 AI 助理查過其中十個縣市的報價，留了一份只有整數的筆記。拿它和歷史紀錄裡 9 點 30 分那一筆比，十個縣市、二十位候選人，最多差 0.5 個百分點。

「早上八點」是我選的。換個時間點結果會不會差很多？我把選前幾個時間點都算了一次，放在<a href="#brier">算分數那一節</a>。先說結論：從投票前兩週到投票截止前十分鐘，我取的六個時間點都是 19 題，沒中的都是同樣三個縣市。

<figure>
  <a href="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/taiwan-map.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="tw-election-polymarket" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/taiwan-map-mobile.svg' | relative_url }}" width="600" height="1048"><img width="1200" height="750" src="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/taiwan-map.svg' | relative_url }}" alt="兩張台灣地圖並排。左圖依投票日早上市場最看好的人所屬政黨上色，右圖依開票第一名所屬政黨上色。22 個縣市裡只有雲林、台中、新北三個地方顏色不一樣。"></picture>
  </a>
  <figcaption>自製圖表。左圖為 Polymarket 公開的歷史價格（2026-11-28 08:00），右圖依中選會開票資料（截至 11-29）。縣市界線取自內政部國土測繪中心「直轄市、縣市界線」開放資料（政府資料開放授權條款第 1 版），經簡化後繪製。</figcaption>
</figure>

先看地圖：左圖用顏色表示市場最看好的人屬於哪個政黨，顏色深淺表示價格高低；右圖是開票第一名的政黨。兩張幾乎一樣，只有三個地方換了顏色。下面這張把 22 個縣市照市場價格由高到低排開：

<figure>
  <a href="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/scorecard.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="tw-election-polymarket" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/scorecard-mobile.svg' | relative_url }}" width="600" height="1258"><img width="1200" height="880" loading="lazy" decoding="async" src="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/scorecard.svg' | relative_url }}" alt="22 個縣市依市場價格由高到低排列。市場最看好的人在 19 個縣市開票第一名；沒中的三個是雲林（82%）、台中（75%）、新北（約 64%）。價格九成以上的 9 個縣市全中。"></picture>
  </a>
  <figcaption>自製圖表。價格為 Polymarket 公開的歷史價格（2026-11-28 08:00，台北時間）；結果依中選會開票資料（截至 11-29）。</figcaption>
</figure>

先看整體：

- **22 題中 19 題。**
- 六都 6 題中 4 題，台中、新北沒中。
- 價格在九成以上的 9 個縣市，全部命中。
- 沒中的三題，當時的價格是 82%（雲林）、75%（台中）、63.5%（新北）。

<details class="pm-fold">
  <summary>點開看 22 個縣市的完整對照表</summary>
<!-- AUTO:full22 -->
<div class="pm-wrap">
<table class="pm-table">
<caption>22 個縣市完整對照表（依投票日早上 8 點的市場價格排序，票數採 11 月 29 日開票結果）</caption>
<thead><tr><th>縣市</th><th>市場最看好</th><th class="num">當時價格</th><th>開票第一名</th><th class="num">領先票數</th><th class="num">領先（百分點）</th><th class="num">這題的 Brier</th><th>結果</th></tr></thead>
<tbody>
<tr><td>金門縣</td><td>陳玉珍</td><td class="num">98.95%</td><td>陳玉珍</td><td class="num">15,497</td><td class="num">34.23</td><td class="num">0.0001</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>苗栗縣</td><td>鍾東錦</td><td class="num">96.2%</td><td>鍾東錦</td><td class="num">69,456</td><td class="num">24.42</td><td class="num">0.0014</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>南投縣</td><td>許淑華</td><td class="num">95.35%</td><td>許淑華</td><td class="num">67,947</td><td class="num">24.99</td><td class="num">0.0022</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>屏東縣</td><td>周春米</td><td class="num">95%</td><td>周春米</td><td class="num">101,066</td><td class="num">22.92</td><td class="num">0.0025</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>嘉義縣</td><td>蔡易餘</td><td class="num">94.05%</td><td>蔡易餘</td><td class="num">31,297</td><td class="num">11.73</td><td class="num">0.0035</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>台南市</td><td>陳亭妃</td><td class="num">93.85%</td><td>陳亭妃</td><td class="num">77,321</td><td class="num">7.78</td><td class="num">0.0038</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>新竹市</td><td>高虹安</td><td class="num">92.5%</td><td>高虹安</td><td class="num">39,898</td><td class="num">17.74</td><td class="num">0.0056</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>嘉義市</td><td>王美惠</td><td class="num">91%</td><td>王美惠</td><td class="num">14,451</td><td class="num">11.03</td><td class="num">0.0081</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>桃園市</td><td>張善政</td><td class="num">90.5%</td><td>張善政</td><td class="num">132,045</td><td class="num">11.35</td><td class="num">0.0090</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>台東縣</td><td>吳秀華</td><td class="num">89.5%</td><td>吳秀華</td><td class="num">28,013</td><td class="num">24.96</td><td class="num">0.0110</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>花蓮縣</td><td>游淑貞</td><td class="num">87.3%</td><td>游淑貞</td><td class="num">357</td><td class="num">0.21</td><td class="num">0.0161</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>連江縣</td><td>王忠銘</td><td class="num">86.5%</td><td>王忠銘</td><td class="num">1,283</td><td class="num">16.65</td><td class="num">0.0182</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>彰化縣</td><td>陳素月</td><td class="num">84%</td><td>陳素月</td><td class="num">35,443</td><td class="num">5.45</td><td class="num">0.0256</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>雲林縣</td><td>張嘉郡</td><td class="num">82%</td><td>劉建國</td><td class="num">173</td><td class="num">0.05</td><td class="num">0.6724</td><td><span class="pm-miss">沒中</span></td></tr>
<tr><td>高雄市</td><td>賴瑞隆</td><td class="num">78.5%</td><td>賴瑞隆</td><td class="num">104,154</td><td class="num">7.11</td><td class="num">0.0462</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>宜蘭縣</td><td>林國漳</td><td class="num">77%</td><td>林國漳</td><td class="num">23,093</td><td class="num">9.41</td><td class="num">0.0529</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>台中市</td><td>江啟臣</td><td class="num">75%</td><td>何欣純</td><td class="num">35,079</td><td class="num">2.29</td><td class="num">0.5625</td><td><span class="pm-miss">沒中</span></td></tr>
<tr><td>澎湖縣</td><td>陳振中</td><td class="num">71.5%</td><td>陳振中</td><td class="num">5,634</td><td class="num">10.90</td><td class="num">0.0812</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>新竹縣</td><td>鄭朝方</td><td class="num">67%</td><td>鄭朝方</td><td class="num">51,599</td><td class="num">16.97</td><td class="num">0.1089</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>新北市</td><td>蘇巧慧</td><td class="num">63.5%</td><td>李四川</td><td class="num">64,925</td><td class="num">2.97</td><td class="num">0.4032</td><td><span class="pm-miss">沒中</span></td></tr>
<tr><td>基隆市</td><td>謝國樑</td><td class="num">56.5%</td><td>謝國樑</td><td class="num">7,125</td><td class="num">3.66</td><td class="num">0.1892</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>台北市</td><td>蔣萬安</td><td class="num">55.5%</td><td>蔣萬安</td><td class="num">116,726</td><td class="num">8.03</td><td class="num">0.1980</td><td><span class="pm-hit">中</span></td></tr>
</tbody>
</table>
</div>
<!-- /AUTO:full22 -->
</details>

只看「中幾題」會漏掉很多事。花蓮那一題，市場給了將近九成，最後也中了，但第一名開票只領先 357 票。台北那一題市場只給五成五，最後贏了 8 個百分點。這兩題在「中幾題」裡都只是一個勾。

要把「有多少把握」也算進去，需要一把更細的尺。在那之前，先把價格為什麼能讀成機率講清楚。

## 一道是非題，怎麼變成機率 {#what}

「某某會當選嗎？」這題有兩種憑證，「會」和「不會」。規則只有一條：**到最後，答對的那一種每份換回 1 美元，答錯的那一種變成 0。**[[6]](https://web.archive.org/web/20261103220445/https://docs.polymarket.com/concepts/positions-tokens)

假設有個人認為這件事有七成會發生，「會」這份憑證在他心裡大概值 70 美分。每個人心裡的數字不一樣，有人覺得九成、有人覺得四成。大家互相買賣，成交在哪個價格，就是所有出錢的人拉扯出來的結果。

<figure>
  <a href="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/yes-no-share.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="tw-election-polymarket" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/yes-no-share-mobile.svg' | relative_url }}" width="400" height="1040"><img width="960" height="492" loading="lazy" decoding="async" src="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/yes-no-share.svg' | relative_url }}" alt="一道是非題有「會」和「不會」兩種憑證。到期前「會」賣 70 美分、「不會」賣 30 美分；到期後答對的每份換回 1 美元，答錯歸零。70 美分可以粗讀成七成的機會。"></picture>
  </a>
  <figcaption>自製圖解。70 美分是示意數字。</figcaption>
</figure>

這個想法比區塊鏈老得多。1907 年，統計學家高爾頓（Francis Galton）在《自然》期刊發表了一個觀察：英國一場牲畜市集上，787 份有效的猜測，猜的是一頭牛宰殺後的重量；把所有猜測排起來，正中間那一份和實際重量差不到 1%。[[7]](https://www.nature.com/articles/075450a0)預測市場做的是同一件事，只是把「猜一個數字」換成「買賣一份憑證」，讓這個合起來的答案隨時在更新。

經濟學家研究這件事很久了。Wolfers 和 Zitzewitz 在 2004 年回顧過各種預測市場，在他們整理的案例裡，市場給的預測通常相當準。[[8]](https://www.aeaweb.org/articles?id=10.1257/0895330041371321)但「價格等於機率」有沒有理論根據，學界吵過一輪。Manski 指出兩者不一定相等；Wolfers 和 Zitzewitz 後來回應，在相當廣的條件下，價格會接近交易者看法的平均，偏多少要看大家多怕風險、看法有多分歧。[[9]](https://www.nber.org/papers/w10359)[[10]](https://www.nber.org/papers/w12200)

白話說：**把價格讀成機率，是個好用的近似，不是定理。**整篇都用這個近似，所以先講清楚。

### 一場選舉不只兩個人

實際的縣市長選舉不是一道是非題，是好幾道綁在一起：平台列名的每位候選人各有一題「這個人會當選嗎」，另外還有一題「其他人」。這次 22 個縣市在 Polymarket 上都是這種結構。

平台把這幾題綁成「只有一個會成立」（文件裡叫 negative risk）：手上有一份「甲不會當選」，可以換成其他每個選項各一份「會當選」。[[11]](https://web.archive.org/web/20261103220436/https://docs.polymarket.com/concepts/negative-risk)道理很直白，甲沒贏，贏的一定在其他選項裡。這讓同一場選舉裡每個選項的價格互相牽制，全部加起來會接近 1 美元。

這對讀數字有兩個影響。第一，三個人以上的選舉，最被看好的人價格可以低於五成。第二，市場列名的不一定是全部的參選人：台北有六位參選人，市場上列名的只有三位，其餘歸在「其他」。所以每個縣市前兩名的價格加起來不一定剛好是 1：這次 22 個縣市落在 0.93 到 1.02 之間。

## 勝率不是得票率 {#poll}

很多人第一次看到預測市場的數字，會拿去跟民調比，然後嚇一跳：民調差 5 個百分點，市場怎麼是 90 比 10？

因為兩邊量的是不同的東西。

- 民調問受訪者「你支持誰」，拿來估計的是**得票率**：他會拿走多少有效票。
- 市場問的是「誰會贏」，價格對應的是**勝率**：他贏的機會有幾成。

台南是很好的例子。投票日早上，市場給陳亭妃大約 94% 的勝率；陳亭妃最後的得票率是 52.49%。[[2]](https://www.businessweekly.com.tw/focus/blog/3023669)94 和 52 差了 40 幾，但這不代表市場錯了 40 個百分點。兩個數字的單位不同，不能相減。

<figure>
  <a href="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/win-vs-share.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="tw-election-polymarket" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/win-vs-share-mobile.svg' | relative_url }}" width="600" height="640"><img width="1200" height="560" loading="lazy" decoding="async" src="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/win-vs-share.svg' | relative_url }}" alt="一條鐘形曲線表示選前對領先幅度的估計：最可能領先 6 個百分點，標準差 4 個百分點。曲線落在零右邊的面積約 93%，就是勝選機率。得票率只領先一點點，勝選機率也可以很高。"></picture>
  </a>
  <figcaption>自製圖解。領先 6 個百分點、標準差 4 個百分點是我設的示意數字，不是任何一個縣市的實際估計。</figcaption>
</figure>

想像選前估計某位候選人「大概領先 6 個百分點」，但這個估計有不確定性。假設最後的領先幅度呈鐘形的常態分布，中心在 6，分散的程度（統計上叫標準差）是 4 個百分點。那他最後真的贏，也就是領先幅度大於零的機率，是鐘形曲線落在零右邊的面積，大約 93%。

**領先幅度不用大，只要夠穩，勝率就會很高。**反過來，同樣領先 6 個百分點，估計很不穩的話，勝率可能只剩六、七成。市場價格同時在回答兩件事：領先多少，以及這個領先有多可靠。只看一個價格，分不出這兩件事各占多少。

這也是我不寫「預測市場比民調準」的原因。兩者要比，得找同一個時間，把民調也換算成勝率，再用同一把尺打分數。這次我沒有這份資料，所以這篇只驗市場自己。

## 命中率不夠用，要算 Brier 分數 {#brier}

假設有三位預報員，各自預報了 100 天「明天會不會下雨」，三個人每天都說會，結果都是 80 天有下。命中率一樣是 80%。

但他們講話的方式不一樣：

- 甲每天都說「51% 會下」。
- 乙每天都說「99% 會下」。
- 丙每天都說「80% 會下」。

誰比較好？直覺是丙：他說八成，真的就是八成。甲太沒把握，等於沒講。乙太有把握，那 20 個沒下雨的日子，他每一次都錯得很徹底。

1950 年，氣象學家 Glenn Brier 替這種直覺訂了一個算法，原本就是拿來檢驗天氣預報的：[[12]](https://journals.ametsoc.org/view/journals/mwre/78/1/1520-0493_1950_078_0001_vofeit_2_0_co_2.xml)

<div class="pm-formula">每一題的分數 ＝（說的機率 − 實際結果）<sup>2</sup>　　實際發生記 1，沒發生記 0</div>

全部題目取平均，就是 Brier 分數。**越低越好**：每題都說對而且說得斬釘截鐵是 0；每題都說五五波會得到 0.25；每題都斬釘截鐵卻全錯是 1。

<div class="pm-wrap">
<table class="pm-table">
<caption>命中率一樣，分數不一樣（作者計算）</caption>
<thead><tr><th>預報員</th><th class="num">每天說的機率</th><th class="num">命中率</th><th class="num">Brier 分數</th><th>評語</th></tr></thead>
<tbody>
<tr><td>甲</td><td class="num">51%</td><td class="num">80%</td><td class="num">0.244</td><td>太沒把握，跟每天說五五波差不多</td></tr>
<tr><td>乙</td><td class="num">99%</td><td class="num">80%</td><td class="num">0.196</td><td>太有把握，沒下雨的那 20 天每天被記將近 1 分</td></tr>
<tr><td>丙</td><td class="num">80%</td><td class="num">80%</td><td class="num">0.160</td><td>說多少就是多少，分數最好</td></tr>
</tbody>
</table>
</div>

這個算法有個重要性質：**照自己真正相信的機率去報，長期平均下來分數最好。**故意說得比較有把握，或故意保守，平均都會吃虧。統計學上叫它「嚴格適當評分規則」（strictly proper scoring rule）。[[13]](https://sites.stat.washington.edu/raftery/Research/PDF/Gneiting2007jasa.pdf)

下面這個小工具可以自己拉拉看，感受一下「很有把握卻沒發生」被記得多重：

<div class="pm-calc" id="pm-calc">
  <label for="pm-calc-p">說這件事會發生的機率：<span id="pm-calc-pv">80</span>%</label>
  <input type="range" id="pm-calc-p" min="1" max="99" value="80" aria-describedby="pm-calc-hint">
  <div class="pm-calc-out">
    <div>事情<strong class="pm-hit" style="display:inline;font-size:1em">發生了</strong>，這題的分數<strong id="pm-calc-yes">0.040</strong></div>
    <div>事情<strong class="pm-miss" style="display:inline;font-size:1em">沒發生</strong>，這題的分數<strong id="pm-calc-no">0.640</strong></div>
  </div>
  <p id="pm-calc-hint" style="margin:10px 0 0;color:#5F5B53;font-size:0.92em">分數越低越好。預設的 80% 是教學示意：說八成的事沒發生，一題就記 0.64 分，要十六題「說八成也真的發生」才能把平均拉回約 0.075。</p>
</div>
<script>
(function(){var s=document.getElementById('pm-calc-p');if(!s)return;var pv=document.getElementById('pm-calc-pv'),y=document.getElementById('pm-calc-yes'),n=document.getElementById('pm-calc-no');function u(){var p=s.value/100;pv.textContent=s.value;function f(v){return v<0.001?'小於 0.001':v.toFixed(3);}y.textContent=f((1-p)*(1-p));n.textContent=f(p*p);}s.addEventListener('input',u);u();})();
</script>

套到這次選舉，每個縣市各得一個分數：

<figure>
  <a href="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/brier-bars.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="tw-election-polymarket" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/brier-bars-mobile.svg' | relative_url }}" width="600" height="1130"><img width="1200" height="816" loading="lazy" decoding="async" src="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/brier-bars.svg' | relative_url }}" alt="22 個縣市各自的 Brier 分數長條圖。雲林、台中、新北三條特別長，合計占全部平方誤差將近七成；其餘 19 條大多很短。"></picture>
  </a>
  <figcaption>自製圖表，作者計算。長條越長，代表這一題被記得越重。</figcaption>
</figure>

<!-- AUTO:summary -->
<div class="pm-wrap">
<table class="pm-table">
<caption>市場價格對 2026 縣市長選舉開票結果（作者計算）</caption>
<thead><tr><th>指標</th><th class="num">六都</th><th class="num">22 縣市</th><th>怎麼讀</th></tr></thead>
<tbody>
<tr><td>市場最看好的人，開票第一名</td><td class="num">4／6</td><td class="num">19／22</td><td>只看方向對不對</td></tr>
<tr><td>Brier 分數（越低越好）</td><td class="num">0.2038</td><td class="num">0.1101</td><td>每題都說五五波是 0.25</td></tr>
<tr><td>同一批人，每題都說八成</td><td class="num">0.2400</td><td class="num">0.1218</td><td>不看個別差異的偷懶做法</td></tr>
<tr><td>照市場價格，預期中幾題</td><td class="num">4.6</td><td class="num">18.2</td><td>把每題的價格加起來</td></tr>
</tbody>
</table>
</div>
<!-- /AUTO:summary -->

怎麼讀這張表，我的看法有三點。

**一、先擺三個數字。**對同一批最被看好的人：照市場價格逐題給分是 0.110，一律說八成是 0.122，一律說五五波是 0.250。

**二、它贏「偷懶做法」贏得不多。**表的第三列是我加的對照：同樣挑市場看好的那 22 個人，但不管哪個縣市，一律說「八成」。這樣得到 0.122，和市場逐題定價的 0.110 很接近。這個對照有點作弊，因為「挑誰」已經借用了市場的答案，「八成」也是看了結果才選的。但它能分開兩件事：**會挑領先的人**是一種本事，**能分辨哪一場是九成五、哪一場只有六成**是另一種本事。這次的資料顯示市場有前一種；後一種，22 題看不太出來。

**三、預期值和實際差不多。**把 22 題的價格加起來是 18.2，意思是照市場自己給的機率，預期會中 18 題左右。實際中 19 題。這和「市場的機率大致可信」不矛盾，但 22 題也證明不了更多。

再把題目按價格高低分三組，看「說幾成，後來是不是真的發生幾成」。這個檢查叫校準（calibration）：

<!-- AUTO:calib -->
<div class="pm-wrap">
<table class="pm-table">
<caption>校準檢查：市場說的機率，和實際命中（作者計算）</caption>
<thead><tr><th>市場把握度</th><th class="num">題數</th><th class="num">平均價格</th><th class="num">實際命中</th><th>沒中的</th></tr></thead>
<tbody>
<tr><td>九成以上</td><td class="num">9</td><td class="num">94%</td><td class="num">9／9</td><td>無</td></tr>
<tr><td>七成到未滿九成</td><td class="num">9</td><td class="num">81%</td><td class="num">7／9</td><td>台中、雲林</td></tr>
<tr><td>未滿七成</td><td class="num">4</td><td class="num">61%</td><td class="num">3／4</td><td>新北</td></tr>
</tbody>
</table>
</div>
<!-- /AUTO:calib -->

價格最高的那一組九題全中。另外兩組分別是九題中七題、四題中三題。每一組只有個位數的題目，任何一組多錯或少錯一題，比例就會差十幾二十個百分點。這張表只能當成「沒有看到明顯離譜」的檢查，不能當成校準良好的證明。

### 換一個時間點，結果會變嗎

<!-- AUTO:history -->
<div class="pm-wrap">
<table class="pm-table">
<caption>同一套算法，換不同時間點的價格（作者計算）</caption>
<thead><tr><th>取價時間（台北）</th><th class="num">命中</th><th class="num">Brier 分數</th><th>沒中的</th></tr></thead>
<tbody>
<tr><td>投票前 30 天</td><td class="num">20／22</td><td class="num">0.128</td><td>台中、雲林</td></tr>
<tr><td>投票前 14 天</td><td class="num">19／22</td><td class="num">0.106</td><td>雲林、台中、新北</td></tr>
<tr><td>投票前 7 天</td><td class="num">19／22</td><td class="num">0.118</td><td>雲林、台中、新北</td></tr>
<tr><td>投票前 3 天</td><td class="num">19／22</td><td class="num">0.109</td><td>雲林、台中、新北</td></tr>
<tr><td>投票前一天下午</td><td class="num">19／22</td><td class="num">0.115</td><td>雲林、台中、新北</td></tr>
<tr><td>投票日早上 8 點（本文採用）</td><td class="num">19／22</td><td class="num">0.110</td><td>雲林、台中、新北</td></tr>
<tr><td>投票截止前 10 分鐘</td><td class="num">19／22</td><td class="num">0.111</td><td>雲林、台中、新北</td></tr>
</tbody>
</table>
</div>
<!-- /AUTO:history -->

從投票前兩週到投票截止前十分鐘，表列的六個時間點都是 19 題，沒中的都是雲林、台中、新北，分數在 0.106 到 0.118 之間。

唯一不一樣的是一個月前。那時新北的價格還偏向後來開票第一名的李四川，所以命中是 20 題；但整體分數 0.128 反而是這幾個時間點裡最差的。**多中一題，分數卻比較差**，剛好再示範一次命中率和 Brier 分數量的是不同的東西。

## 五個最接近的縣市，錯了三個 {#misses}

先說一件容易忘的事：**八成的事沒發生，不等於「八成」這個數字錯了。**長期來看，說八成的事本來就該有兩成不發生。只看台中一題，或只看雲林一題，沒辦法判定市場錯。

但把 22 個縣市照前兩名的**得票率差距**排一次，有一件事很顯眼。差距不到 4 個百分點的縣市只有五個：

<!-- AUTO:close -->
<div class="pm-wrap">
<table class="pm-table">
<caption>11 月 29 日開票結果中，前兩名差距不到 4 個百分點的五個縣市</caption>
<thead><tr><th>縣市</th><th>市場最看好</th><th class="num">當時價格</th><th>開票第一名</th><th class="num">領先票數</th><th>結果</th></tr></thead>
<tbody>
<tr><td>雲林縣</td><td>張嘉郡</td><td class="num">82%</td><td>劉建國</td><td class="num">173 票（0.05 個百分點）</td><td><span class="pm-miss">沒中</span></td></tr>
<tr><td>花蓮縣</td><td>游淑貞</td><td class="num">87.3%</td><td>游淑貞</td><td class="num">357 票（0.21 個百分點）</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>台中市</td><td>江啟臣</td><td class="num">75%</td><td>何欣純</td><td class="num">35,079 票（2.29 個百分點）</td><td><span class="pm-miss">沒中</span></td></tr>
<tr><td>新北市</td><td>蘇巧慧</td><td class="num">63.5%</td><td>李四川</td><td class="num">64,925 票（2.97 個百分點）</td><td><span class="pm-miss">沒中</span></td></tr>
<tr><td>基隆市</td><td>謝國樑</td><td class="num">56.5%</td><td>謝國樑</td><td class="num">7,125 票（3.66 個百分點）</td><td><span class="pm-hit">中</span></td></tr>
</tbody>
</table>
</div>
<!-- /AUTO:close -->

**得票率最接近的五個縣市裡，市場最看好的人有三位沒有拿到開票第一名。**其餘 17 個差距比較大的縣市，市場全中。（如果改照票數的張數排，連江、澎湖這些人口少的縣會排進前五，那是另一個問題。）

我認為這是這份成績單最精確、也最值得記下來的一句話，而且我只打算說到這裡。它不能推出「市場在這幾個地方過度自信」：一場選舉開票時只差 173 票，不代表選前它就是五五波，那是看了答案才知道的事。它也推不出為什麼。

要往下追，有一個問題是查得出來的：雲林整個縣的題目加起來，到我擷取資料時累積交易量大約 10 萬美元。當時那個八成穩不穩，要看那一刻想買的最高出價和想賣的最低要價差多遠、各掛了多少量。這份資料我沒有，事後也補不回來。後面談「畫面上的價格」時會說明為什麼這件事重要。

## 開票夜：價格什麼時候轉向 {#night}

下午四點投票截止，開始開票。同一份歷史價格可以回答另一個問題：市場上的價格，什麼時候轉向？

<figure>
  <a href="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/election-night.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="tw-election-polymarket" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/election-night-mobile.svg' | relative_url }}" width="600" height="720"><img width="1200" height="600" loading="lazy" decoding="async" src="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/election-night.svg' | relative_url }}" alt="開票夜三條價格線。新北蘇巧慧、台中江啟臣的價格在投票截止後一小時內從七成左右掉到一成以下；雲林張嘉郡的價格多次穿過五成，晚上十點以後才跌到接近零。"></picture>
  </a>
  <figcaption>自製圖表。價格為 Polymarket 公開的歷史價格，每 20 分鐘取一筆；橫軸是台北時間。新北、台中兩題在 11 月 29 日凌晨 1 點 03 到 04 分結案，線畫到結案前最後一筆。</figcaption>
</figure>

三個沒中的縣市，走法完全不同。

<div class="pm-wrap">
<table class="pm-table">
<caption>投票日早上市場最看好的人，開票夜的價格（每 20 分鐘取一筆，台北時間）</caption>
<thead><tr><th>縣市</th><th class="num">16:00</th><th class="num">16:20</th><th class="num">16:40</th><th class="num">17:00</th><th>之後</th></tr></thead>
<tbody>
<tr><td>新北｜蘇巧慧</td><td class="num">70.5%</td><td class="num">20%</td><td class="num">2.9%</td><td class="num">2.7%</td><td>到結案前，每一筆都低於一成</td></tr>
<tr><td>台中｜江啟臣</td><td class="num">72.5%</td><td class="num">71.5%</td><td class="num">19.5%</td><td class="num">5.5%</td><td>到結案前，每一筆都低於一成</td></tr>
<tr><td>雲林｜張嘉郡</td><td class="num">85.5%</td><td class="num">58%</td><td class="num">56.5%</td><td class="num">58.5%</td><td>18:40 回到 85.5%，20:00 掉到 23.5%，21:40 又回到 82%，22:40 是 0.5%</td></tr>
</tbody>
</table>
</div>

用「對手的價格第一次超過原本最被看好的人」當成轉向的時間，新北是 16:20，台中是 16:40，都在投票截止後四十分鐘以內。之後到結案前，原本最被看好的人每一筆價格都低於一成。

雲林是另一回事。張嘉郡的價格在晚上七點四十分到十點之間，三度穿過五成：九點四十分還有 82%，二十分鐘後剩 19%，再過四十分鐘是 0.5%。那一夜開完票，張嘉郡落後 173 票。

花蓮也值得看一眼。市場最看好的游淑貞最後是開票第一名，算「中」；但游淑貞的價格在五點二十分掉到 38%，之後上下震盪，九點四十分才回到九成以上。成績單上的一個勾，中間有過這一段。

這張圖有兩個讀法要小心。第一，每 20 分鐘才取一筆，更細的起伏看不到。第二，價格轉向的時間，不等於題目結案的時間，後者要走完<a href="#resolve">後面會講的那套程序</a>。

## 畫面上的價格和交易量，各是什麼 {#volume}

到目前為止我一直說「價格」，好像它是一個確定的數字。其實不是。

每一題背後有一張**委託簿**：所有人想買的價格和數量、想賣的價格和數量，排成一張表。同一個時間點至少有三個「價格」：

- **最高買價**：現在有人願意出的最高價。
- **最低賣價**：現在有人願意賣的最低價。
- **上一筆成交價**：最近一次真的成交在多少。

Polymarket 的文件寫得很清楚：畫面上顯示的機率，是最高買價和最低賣價的**正中間**；如果兩者差超過 10 美分，就改顯示上一筆成交價。[[14]](https://web.archive.org/web/20261108184908/https://docs.polymarket.com/concepts/prices-orderbook)

拿開票隔天早上的雲林當例子。「張嘉郡會當選嗎」這一題，當時的委託簿長這樣：

<div class="pm-duo">
  <div><span>最高買價／最低賣價</span><strong>3.8 ¢／7.6 ¢</strong><span>正中間是 5.7 美分，畫面顯示的就是這個</span></div>
  <div><span>上一筆成交價</span><strong>3.4 ¢</strong><span>比畫面上的數字低了四成</span></div>
</div>

同一份資料裡，照平台的規則畫面該顯示 5.7 美分，上一筆卻成交在 3.4 美分。買價和賣價相差 3.8 美分，是中間價的三分之二。**冷門的題目，或局勢正在變的時候，「現在的價格」本身就是模糊的。**我這篇用的歷史價格每個時間點只有一個數字，背後的買賣價差有多大，看不到。

交易量是另一個容易被讀錯的數字。

<!-- AUTO:volume -->
<div class="pm-wrap">
<table class="pm-table">
<caption>累積交易量前六名（2026-11-29 早上擷取，含開票後的成交）</caption>
<thead><tr><th>縣市</th><th class="num">累積交易量（美元）</th><th class="num">占 22 縣市合計</th><th class="num">市場把握度</th><th>結果</th></tr></thead>
<tbody>
<tr><td>台北市</td><td class="num">1,513 萬</td><td class="num">71.3%</td><td class="num">55.5%</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>新北市</td><td class="num">226 萬</td><td class="num">10.6%</td><td class="num">63.5%</td><td><span class="pm-miss">沒中</span></td></tr>
<tr><td>台中市</td><td class="num">106 萬</td><td class="num">5.0%</td><td class="num">75%</td><td><span class="pm-miss">沒中</span></td></tr>
<tr><td>桃園市</td><td class="num">78 萬</td><td class="num">3.7%</td><td class="num">90.5%</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>高雄市</td><td class="num">76 萬</td><td class="num">3.6%</td><td class="num">78.5%</td><td><span class="pm-hit">中</span></td></tr>
<tr><td>台南市</td><td class="num">33 萬</td><td class="num">1.6%</td><td class="num">93.85%</td><td><span class="pm-hit">中</span></td></tr>
</tbody>
</table>
</div>
<!-- /AUTO:volume -->

22 個縣市長的題目加起來，累積交易量大約 2,121 萬美元，台北一個就占了七成。這個數字很容易被讀成「有兩千萬美元在替這些價格背書」。有三個理由不能這樣讀：

**一、交易量是「轉手了多少」，不是「押了多少」。**同一筆錢今天買、明天賣、後天再買，每一次都會累加進去。

**二、這是累積到開票隔天的數字。**開票之後的成交也算在內，不代表選前就有這麼多。

**三、交易量不等於人數。**一個人可以用很多個帳戶位址，從這個數字看不出有多少個獨立的判斷。

表裡交易量第二、第三名的新北和台中都沒中。這不代表「錢越多越不準」，樣本太小；它只說明**交易量大，不保證答對**。

## 區塊鏈保證了什麼，沒保證什麼 {#chain}

到這裡還沒提到區塊鏈，因為上面那些問題，放在任何預測市場都一樣。現在把機器打開來看。[[15]](https://web.archive.org/web/20261128000551/https://docs.polymarket.com/concepts/order-lifecycle)

<figure>
  <a href="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/trust-boundary.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="tw-election-polymarket" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/trust-boundary-mobile.svg' | relative_url }}" width="400" height="1112"><img width="960" height="768" loading="lazy" decoding="async" src="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/trust-boundary.svg' | relative_url }}" alt="預測市場從出價到兌回的五個階段：交易者各自判斷、鏈下的委託簿配對、鏈上記帳、認定結果、鏈上兌回。區塊鏈能證明帳沒被改；結果由誰認定靠規則、保證金和投票；價格準不準沒有人保證。"></picture>
  </a>
  <figcaption>自製圖解，依 Polymarket 與 UMA 的公開文件整理。這是概念圖，不是完整的系統規格。</figcaption>
</figure>

圖裡最容易被忽略的是第二層：買單和賣單的配對在區塊鏈**外面**做，由平台營運的系統處理，成交之後才把「誰持有幾份、錢怎麼移動」寫上區塊鏈。所以「紀錄在區塊鏈上」這句話，要拆開來看它到底涵蓋哪些東西：

<div class="pm-wrap">
<table class="pm-table">
<caption>鏈上查得到的，和查不到的</caption>
<thead><tr><th>想查的事</th><th>查得到嗎</th><th>說明</th></tr></thead>
<tbody>
<tr><td>某一筆成交、誰持有幾份</td><td><span class="pm-hit">可以</span></td><td>成交後的移轉寫在鏈上，任何人都能核對，事後改不掉。</td></tr>
<tr><td>過去每一筆成交的價格</td><td><span class="pm-hit">可以</span>，但要自己整理</td><td>資料都在，但要從大量交易紀錄裡回算。</td></tr>
<tr><td>某一刻有哪些掛單、各掛多少</td><td><span class="pm-miss">不行</span></td><td>掛單和撤單在鏈外，沒成交就不會上鏈。要當下有人存下來才有。</td></tr>
<tr><td>某一刻畫面顯示幾 %</td><td><span class="pm-miss">不行</span></td><td>畫面數字多半是從掛單算出來的中間價（價差超過 10 美分時才改顯示上一筆成交），同上。</td></tr>
<tr><td>價格準不準</td><td><span class="pm-miss">不行</span></td><td>沒有任何機制保證。前面整篇在驗的就是這個。</td></tr>
</tbody>
</table>
</div>

**「記在區塊鏈上」回答的是「帳有沒有被偷改」。**很多人以為它順便回答了「價格準不準」和「答案由誰認定」。後面兩題是另外兩套機制的事。

這個區分不只適用於預測市場。把債券、黃金這類現實世界資產搬上鏈，也會碰到一模一樣的問題：鏈上那筆紀錄沒被改，不代表倉庫裡真的有那塊黃金。我之前寫<a href="{{ '/technical/oracle-architecture-risks/' | relative_url }}">預言機的架構與風險</a>時談過，區塊鏈自己看不到外面的世界，「外面發生了什麼」都得靠某個機制帶進來，那個機制就是整個系統最需要被檢查的地方。

## 差 173 票的時候，誰說了算 {#resolve}

絕大多數的選舉，「誰贏」沒有人會吵。這次剛好有一個會吵的。

先看規則。每個縣市長題目的說明裡都有同一段話，大意是：[[5]](https://web.archive.org/web/20261103220854/https://docs.polymarket.com/market-data/overview)

- 依「可信報導的共識」認定誰成為下一任縣市長。
- 有歧義的話，只看台灣中央選舉委員會公布的正式結果。
- 到美東時間 2027 年 6 月 30 日晚上 11 點 59 分（台北時間 7 月 1 日中午）還沒有結果，就判給「其他」。

再看流程。Polymarket 用的是一套叫 UMA 的系統，做法叫「樂觀預言機」。預言機（oracle）是把區塊鏈外面發生的事帶進區塊鏈的機制；「樂觀」的意思是先接受有人提出的答案，留一段時間讓人反對，沒人反對就算數。[[16]](https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution)[[17]](https://docs.uma.xyz/protocol-overview/how-does-uma-resolve-prediction-markets)

<figure>
  <a href="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/resolution-flow.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="tw-election-polymarket" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/resolution-flow-mobile.svg' | relative_url }}" width="400" height="1388"><img width="944" height="840" loading="lazy" decoding="async" src="{{ '/assets/img/technical/taiwan-election-polymarket-scorecard/resolution-flow.svg' | relative_url }}" alt="認定結果的流程：提案者押保證金提出結果，2 小時內沒人異議就通過；有人異議則重新提案，第二次仍被異議才進入討論期與 UMA 代幣持有人投票，整段約 4 到 6 天。雲林縣長這一題已經有人提出異議。"></picture>
  </a>
  <figcaption>自製圖解，依 Polymarket 與 UMA 的公開文件整理；雲林的狀態為 2026-11-29 早上擷取。</figcaption>
</figure>

1. 有人押一筆保證金，提出「這題的答案是某某」。文件舉的例子是 750 美元左右；這批台灣選舉題目的資料欄位寫的是 500。
2. 提案之後有 2 小時讓人反對。沒人反對，答案通過，這一題結案。
3. 有人反對的話，反對的人也要押同額的保證金，然後重新提案一輪。
4. 第二輪又被反對，才會升級：先討論 24 到 48 小時，再由 UMA 代幣的持有人投票，大約 48 小時。

照文件的說法，沒人反對的題目大約兩小時結案；吵到投票的，前後要四到六天。提案太早或提錯的人，保證金會被沒收。

我擷取資料的時候（開票隔天早上 8 點 25 分），22 個縣市裡有 20 個已經結案，多數在開票當晚到凌晨之間完成。

當時沒結案的兩個是雲林和花蓮，正好是票數最接近的兩個。雲林「張嘉郡會當選嗎」這一題，資料裡的狀態是「有異議」，歷程欄位依序記著：提案、提案、異議、異議。我能確定的是**已經有人押保證金反對過提案**；它有沒有走到代幣持有人投票那一步，從我拿到的欄位判斷不出來，所以不寫。

實際的反對理由我沒有存到。但規則本身留了一個問題。規則說「依可信報導的共識」，又說「有歧義時只看中選會的正式結果」。11 月 29 日早上，雲林已經開完票，前兩名差 173 票，當選名單還沒公告。依《選罷法》第 69 條，縣市長選舉前兩名的票數差距在有效票的千分之三以內時，第二名可以在投票日後七天內向法院聲請重新計票。[[4]](https://www.cna.com.tw/news/aipl/202611290013.aspx)[[18]](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=69)雲林的差距大約是萬分之五，在可以聲請的範圍內。中選會在開票後的記者會上，也被問到雲林和花蓮可能聲請驗票的事。[[4]](https://www.cna.com.tw/news/aipl/202611290013.aspx)

回到 11 月 29 日當天，該採信開票報導，還是等中選會公告？這份紀錄裡看不到提案人和反對者各自的理由。

這就是預言機問題最具體的樣子。**程式可以把「答對的人每份換回 1 美元」執行得分毫不差，但「誰答對」這句話，最後還是要有人判斷。**平常這個判斷便宜到感覺不到它存在。爭議如果一路升級，它會變成一場投票，而票數是照每個人押進去的 UMA 代幣數量算的。

### 重新計票後，為什麼分數沒變？ {#recount-detail}

中選會在 [12 月 4 日公告當選人名單](https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf)，22 位縣市長都和上表的開票第一名一致。後來兩地法院重新計票，[中選會 12 月 18 日公布更正結果](https://web.cec.gov.tw/central/article/66717)。

- **雲林**由劉建國拿下 178,338 票，張嘉郡 178,188 票，差 150 票。市場原先看好張嘉郡，這題仍算沒中。
- **花蓮**游淑貞拿到 62,786 票，張峻 62,548 票，差 238 票。[花蓮地院公布的各候選人票數](https://www.judicial.gov.tw/tw/cp-1888-1667962-d4251-1.html)也能核對。市場看好游淑貞，這題仍算中。

兩地的票差都縮小了，代入公式的答案卻仍是雲林 0、花蓮 1。沿用投票日上午八點的價格，命中數仍是 19，平均 Brier 分數仍是 0.1101。這次核對到 2026 年 12 月 19 日，沒有另外查證這兩道題在平台上最後怎麼結案。

## 同一晚，兩張合約，平手怎麼算 {#tie}

Polymarket 上還有兩道「哪個政黨拿下最多縣市長席次」的題目，範圍不一樣。一道算全部 22 個縣市，一道只算 9 個市：六都加上基隆、新竹市、嘉義市。

照[中選會的當選人名單](https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf)數一數，兩道題的答案差在這裡。

<div class="pm-wrap">
<table class="pm-table">
<caption>同一場選舉，兩種算法（依中選會 12 月 4 日公告的當選人及推薦政黨統計）</caption>
<thead><tr><th>題目範圍</th><th class="num">國民黨</th><th class="num">民進黨</th><th class="num">無黨籍</th><th>誰最多</th></tr></thead>
<tbody>
<tr><td>全部 22 個縣市</td><td class="num">11</td><td class="num">10</td><td class="num">1</td><td>國民黨</td></tr>
<tr><td>只算 9 個市</td><td class="num">4（台北、新北、桃園、基隆）</td><td class="num">4（台中、台南、高雄、嘉義市）</td><td class="num">1（新竹市）</td><td>平手</td></tr>
</tbody>
</table>
</div>

平手怎麼辦？這道題的規則有寫：**平手時，判給英文名稱字母順序排在前面的政黨。**[[5]](https://web.archive.org/web/20261103220854/https://docs.polymarket.com/market-data/overview)Democratic Progressive Party 的 D，排在 Kuomintang 的 K 前面。

投票日早上八點，9 個市那一題的民進黨選項是 71 美分。開票隔天早上擷取資料時，這個選項顯示的價格大約是 99 美分，兩道題當時都還沒結案。

全台 22 縣市由國民黨拿下最多席。只算 9 個市，兩黨各拿 4 席，套用上面的平手條款，民進黨的英文名稱排在前面。這是照題目規則推算，平台最後怎麼判仍未查證。

**看預測市場的數字之前，先看它算進哪些選舉、平手怎麼處理。**標題只是簡稱，真正的題目是下面那段規則。

## 在台灣，這是拿來看的，不是拿來玩的 {#law}

《公職人員選舉罷免法》第 103 條之 1 第 2 項規定，用電信設備、電子通訊、網際網路這類方式，以選舉、罷免的結果為標的賭博財物，處六個月以下有期徒刑、拘役或新臺幣十萬元以下罰金。[[19]](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=103-1)

這條法律今年已經有判決。橋頭地方法院 115 年度選簡字第 1 號：一名男子在 Polymarket 上對這次九合一選舉的政黨席次下注，三天內陸續投入約 743 枚美元穩定幣（一種價值盯住美元的數位貨幣），最後一次下注的隔天全部賣出，拿回 746.49 枚。帳面上多了大約 3.5 枚，折合新台幣一百元上下。法院判他拘役 30 日，可以易科罰金，以一天 1,000 元折算；賣出所得的 746.49 枚全數沒收。[[20]](https://judgment.judicial.gov.tw/FJUD/data.aspx?id=CTDM%2C115%2C%E9%81%B8%E7%B0%A1%2C1%2C20260826%2C1&ot=in&ty=JD)

帳面多了一百元上下；被沒收的穩定幣折合新台幣兩萬三千多元，拘役如果全數易科罰金，是三萬元。

判決書附的證據清單也值得看一眼：銀行的開戶和交易明細、國內虛擬資產交易所的開戶資料和提幣紀錄、登入的網路位址、幣流分析報告。區塊鏈上的位址不記名，但每一筆移轉都公開。這個案子就是拿銀行、交易所和鏈上的紀錄交叉比對，把兩頭接起來。「不記名」和「全部公開」同時成立，是區塊鏈最常被誤會的地方。

還有兩件事：

- **網站已被封鎖。**今年 5 月起，有使用者從台灣連到 Polymarket 時看到一則告示，寫明該網域涉嫌違反《選罷法》，依苗栗地方法院 115 年聲扣字第 4 號裁定封鎖。[[21]](https://news.cnyes.com/news/id/6468442)
- **民調資料的發布有規定。**《選罷法》第 53 條管的是選舉民調資料怎麼發布：選舉公告之後發布，要載明調查單位、時間、抽樣方式這些事項；投票日前十天到投票截止，則是任何人都不得發布、報導、散布、評論或引述。[[22]](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=53)預測市場的勝率算不算這一條管的資料？中選會 2015 年處理過另一個平台「未來事件交易所」：它在網站上發布候選人當選機率的預測，中選會認定不符合第 53 條第 1 項的要件，各處該公司和轉載的媒體 50 萬元罰鍰。那一案的發布時間在投票日十天以前，受罰的理由是沒有照規定載明事項，不是在最後十天發布。[[23]](https://web.cec.gov.tw/api/file/4a68271d-ff2e-40e8-bfe3-18dd72ff3e47.pdf)那是另一個平台、另一次選舉，不能直接套用到這次；但這是我等到開票完成才整理這篇的原因。

我的立場很簡單：**在台灣，預測市場是拿來看、拿來研究的，不是拿來玩的。**

## 這份驗證的限制 {#limits}

把這份成績單不能證明的事列清楚。

- **只有一場選舉、22 題。**要談校準，需要的題數比這多得多。這份只能說「這次沒有看到明顯離譜」。
- **歷史價格每個時間點只有一個數字。**我用的是平台公開的歷史價格，每 10 分鐘一筆。它背後是中間價還是成交價、當時的買賣價差多大，從這份資料看不出來。
- **22 題彼此不獨立。**同一天的選舉會受同一股全國氣氛影響。如果市場整體高估了某一方，會一次錯好幾題。這次沒中的三題方向不一致，但三題太少，不能拿來排除整體偏差。
- **沒有對照組。**我沒有拿同時間的民調換算成勝率來比。這篇完全沒有回答「市場比民調準嗎」。
- **沒有當時的委託簿。**買賣價差多大、掛單多厚，事後拿不到。有些「價格」可能只是很少人成交出來的數字。
- **票差變了，分數未必跟著變。**這份成績只看預測的人有沒有拿第一。[兩縣重計](#recount-detail)後，前兩名的票差縮小，名次都沒變。這次核對了當選名單，未逐筆查驗平台的歷史價格。
- **「價格等於機率」本身是近似。**前面提過，這在學界有討論。[[9]](https://www.nber.org/papers/w10359)[[10]](https://www.nber.org/papers/w12200)

## 不碰錢也能用的部分 {#use}

預測市場在台灣只能看不能玩，那它對一般人有什麼用？我覺得有用的是它背後的三個習慣，都跟錢無關。

**一、用機率說話。**「這個專案應該來得及」沒辦法事後檢驗；「我覺得有七成會準時上線」可以。開會時把「應該」「可能」「大概」換成數字，光這一步就會逼出很多原本藏起來的分歧。

**二、事前留紀錄。**這一步我自己就沒做好：投票日早上我只請 AI 助理查了十個縣市、記了整數，隔天要對答案才發現不夠用，回頭把 22 個縣市的歷史價格整份補齊。人的記憶在知道結果之後會自動改寫，「我早就覺得會這樣」是最不可靠的一句話。預測要在事前寫下來、標上時間，之後不能改。

**三、事後算分數。**不只算「猜對幾次」。先算 Brier 分數看整體，再照把握的高低分組，看「說八成的那些事，後來發生了幾成」。分了組才看得出自己是習慣說得太滿，還是太保守；這兩種毛病的改法相反。

團隊裡可以直接這樣用：季初每個人對幾件事各寫一個機率，例如某個功能會不會如期上線、某個缺失能不能在期限內修完；存起來，季末對答案、算分數。一張試算表就夠。

---

回到一開始的問題：22 題中 19 題，算準嗎？

我的答案是：它確實會挑領先的人。但得票率最接近的五個縣市裡，它看好的人有三位沒有拿到開票第一名；而它逐題給的把握，分數只比「一律說八成」好一點點。一場選舉、22 題，能說的就到這裡。

雲林從開票時差 173 票，重計後只差 150 票。張嘉郡仍排第二，所以「張嘉郡會當選嗎」這一題的答案仍是 0，失分也一樣是（0.82 − 0）² ＝ 0.6724。

下次再看到「市場說某某有八成會贏」，我會先問兩件事：這個八成是哪一刻留下來的？把同一個來源所有說過八成的題目攤開，最後有幾成發生？

> 文中的名詞（Yes／No 份額、布萊爾分數、校準、樂觀預言機等），在 [Web3 知識庫]({{ '/education/crypto/wiki/' | relative_url }}#prediction)各有一條白話解釋，可以隨時查。

## 參考資料

- **[1]** [自由時報：中選會最新數據！劉建國 17 萬 8357 票勝出 贏對手 173 票（2026-11-28）](https://news.ltn.com.tw/news/politics/breakingnews/5656721)
- **[2]** [商業周刊：2026 九合一選舉開票結果》22 縣市長當選名單、得票數、投票率一次看（2026-11-29）](https://www.businessweekly.com.tw/focus/blog/3023669)
- **[3]** [中央選舉委員會：選舉計票資訊](https://vote.cec.gov.tw/)
- **[4]** [中央社：直轄市長投票率 65.04% 廢除非核家園公投通過（2026-11-29）](https://www.cna.com.tw/news/aipl/202611290013.aspx)
- **[5]** [Polymarket Documentation：Market Data Overview（公開市場資料說明；Wayback Machine 2026-11-03 存檔）。本文的歷史價格、題目規則、結案狀態與交易量，均取自該文件說明的公開資料，擷取日為 2026-11-29](https://web.archive.org/web/20261103220854/https://docs.polymarket.com/market-data/overview)
- **[6]** [Polymarket Documentation：Positions & Tokens（Wayback Machine 2026-11-03 存檔）](https://web.archive.org/web/20261103220445/https://docs.polymarket.com/concepts/positions-tokens)
- **[7]** [Galton, F. (1907)：Vox Populi，Nature 75](https://www.nature.com/articles/075450a0)
- **[8]** [Wolfers, J. & Zitzewitz, E. (2004)：Prediction Markets，Journal of Economic Perspectives 18(2)](https://www.aeaweb.org/articles?id=10.1257/0895330041371321)
- **[9]** [Manski, C. F. (2004)：Interpreting the Predictions of Prediction Markets，NBER Working Paper 10359](https://www.nber.org/papers/w10359)
- **[10]** [Wolfers, J. & Zitzewitz, E. (2006)：Interpreting Prediction Market Prices as Probabilities，NBER Working Paper 12200](https://www.nber.org/papers/w12200)
- **[11]** [Polymarket Documentation：Negative Risk（Wayback Machine 2026-11-03 存檔）](https://web.archive.org/web/20261103220436/https://docs.polymarket.com/concepts/negative-risk)
- **[12]** [Brier, G. W. (1950)：Verification of Forecasts Expressed in Terms of Probability，Monthly Weather Review 78(1)](https://journals.ametsoc.org/view/journals/mwre/78/1/1520-0493_1950_078_0001_vofeit_2_0_co_2.xml)
- **[13]** [Gneiting, T. & Raftery, A. E. (2007)：Strictly Proper Scoring Rules, Prediction, and Estimation，Journal of the American Statistical Association 102(477)](https://sites.stat.washington.edu/raftery/Research/PDF/Gneiting2007jasa.pdf)
- **[14]** [Polymarket Documentation：Prices & Orderbook（Wayback Machine 2026-11-08 存檔）](https://web.archive.org/web/20261108184908/https://docs.polymarket.com/concepts/prices-orderbook)
- **[15]** [Polymarket Documentation：Order Lifecycle（Wayback Machine 2026-11-28 存檔）](https://web.archive.org/web/20261128000551/https://docs.polymarket.com/concepts/order-lifecycle)
- **[16]** [Polymarket Documentation：Resolution（Wayback Machine 2026-11-03 存檔）](https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution)
- **[17]** [UMA Documentation：How does UMA resolve prediction markets?](https://docs.uma.xyz/protocol-overview/how-does-uma-resolve-prediction-markets)
- **[18]** [全國法規資料庫：公職人員選舉罷免法第 69 條](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=69)
- **[19]** [全國法規資料庫：公職人員選舉罷免法第 103 條之 1](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=103-1)
- **[20]** [司法院裁判書系統：臺灣橋頭地方法院 115 年度選簡字第 1 號刑事簡易判決（2026-08-26）](https://judgment.judicial.gov.tw/FJUD/data.aspx?id=CTDM%2C115%2C%E9%81%B8%E7%B0%A1%2C1%2C20260826%2C1&ot=in&ty=JD)
- **[21]** [鉅亨網：Polymarket 在台被封鎖！誤觸選舉盤開發者自曝：半夜被警察叫醒做筆錄（2026-05-22）](https://news.cnyes.com/news/id/6468442)
- **[22]** [全國法規資料庫：公職人員選舉罷免法第 53 條](https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=53)
- **[23]** [中央選舉委員會：委員會議紀錄，討論事項「未來事件交易所於其網站發布就各類公職人員選舉候選人當選機率之預測，是否違反公職人員選舉罷免法第 53 條規定」案（2015 年）](https://web.cec.gov.tw/api/file/4a68271d-ff2e-40e8-bfe3-18dd72ff3e47.pdf)
- **[24]** [中選會 12 月 4 日當選人公告，第 1 至 2 頁](https://web.cec.gov.tw/api/file/75e342d7-567e-48b9-bf11-bf9bf690df09.pdf)
- **[25]** [中選會 12 月 18 日重行審定結果，含兩地法院重新計票明細](https://web.cec.gov.tw/central/article/66717)
- **[26]** [花蓮地院 12 月 14 日縣長選舉重新計票結果](https://www.judicial.gov.tw/tw/cp-1888-1667962-d4251-1.html)
