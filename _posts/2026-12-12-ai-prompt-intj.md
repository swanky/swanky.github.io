---
title: "AI 提示詞寫「最牛逼」會比「最棒」好嗎？台灣版提示詞小抄"
seo_title: "AI 提示詞怎麼寫？從「最牛逼」到「要可落地實證的」，台灣人的繁中 Prompt 小抄"
date: 2026-12-12
published: true
categories: [technical]
tags: [提示詞, 繁體中文, ChatGPT, AI 寫作, 提示詞敏感度]
layout: article
use_glightbox: true
cover_image: /assets/img/linkedin/ai-prompt-intj-cow.jpg
cover_alt: "史旺姬舉起擴音器，金色聲波直衝機械牛尾巴下方的發光輸入孔。機械牛嚇得回頭張大了嘴。"
hero_image: true
cta_context: agentic
related_posts:
  - astra-codex-video
  - agency-over-intelligence
  - ai-benchmarks-2026-landscape
description: "把「最棒」換成「最牛逼」，AI 會做得更好嗎？從「無懈可擊」到「要可落地實證的」，看看不同說法可能帶來的效果，附四段可直接複製的提示詞。"
keywords: AI 提示詞, Prompt, empirical, empirically, 無懈可擊, 最牛逼, 繁體中文, 史旺基
extra_css: |
  .post-content :is(h2,h3) { scroll-margin-top: 100px }
  .post-content .ip-fig { margin: 1.8rem 0 }
  .post-content .ip-tweet { max-width: 550px; margin-inline: auto }
  .post-content .ip-fig img { width: 100%; height: auto; border: 1px solid var(--c-line); border-radius: 12px }
  .post-content .ip-fig figcaption { text-align: left; margin-top: .65rem }
  .post-content .ip-breakdown { display: table; table-layout: fixed; width: 100%; margin: 1.2rem 0 }
  .post-content .ip-breakdown :is(th,td) { font-size: 1rem; line-height: 1.6; text-align: left; letter-spacing: normal; white-space: normal; min-width: 0; padding: .55em .4em }
  .ip-breakdown th:first-child { width: 36% }
  .ip-breakdown th:nth-child(2) { width: 22% }
  .post-content .ip-breakdown tbody tr:nth-child(3) td { background: #fff1cb; color: #604000; font-weight: 700 }
  .post-content .ip-words { display: table; table-layout: fixed; width: 100%; margin: 1.1rem 0 }
  .post-content .ip-words tr :is(th,td) { font-size: 1rem; text-align: left; vertical-align: middle; padding: .65em; white-space: normal; min-width: 0; line-height: 1.65; letter-spacing: normal; overflow-wrap: anywhere }
  .post-content .ip-words th:first-child { width: 35% }
  .post-content .ip-copy { display: inline-block; font: inherit; font-weight: 700; text-align: left; border: 1px solid #c8ac6c; border-radius: 7px; color: #694700; background: #fffaf0; padding: .4em .6em; min-height: 44px; max-width: 100%; cursor: pointer }
  .post-content .ip-copy::after { content: ""; display: inline-block; width: .62em; height: .76em; border: 1.5px solid; box-shadow: 3px 3px 0 -1px #fffaf0, 3px 3px 0 currentColor; margin: 0 .35em 0 .55em }
  .post-content .ip-copy:is(:focus-visible,:hover) { background: #ffecb4 }
  #ip-status:not(:empty) { position: fixed; bottom: 4rem; left: 50%; transform: translateX(-50%); width: max-content; max-width: 90vw; padding: .65em 1em; border-radius: 8px; color: white; background: #232020; z-index: 1090; pointer-events: none }
  @media (max-width: 640px) {
    .post-content .ip-words th:first-child { width: 41% }
    .post-content .ip-words tr :is(th,td) { padding: .5em .35em; font-size: .96rem }
    .post-content .ip-copy { padding: .4em; text-wrap: pretty }
  }
  .post-content .ip-pairs, .post-content .ip-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 1rem; margin: 1.25rem 0 }
  .ip-grid > section, .ip-pairs > div { padding: 1rem; border: 1px solid var(--c-line); border-radius: 10px; background: white }
  .ip-pairs strong, .ip-pairs .ip-take { display: block; margin-bottom: .65rem }
  .post-content .ip-grid h3 { font-size: 1.18rem; margin: 0 0 .6rem; padding: 0 0 .6rem; border-bottom: 2px solid var(--c-gold) }
  .ip-grid h3 span { color: #8a5d00; margin-right: .45rem }
  .post-content .ip-grid p { margin: .7rem 0 }
  .ip-grid small { display: block; color: #59544e; line-height: 1.5; font-size: .94rem; margin-top: .2rem }
  .ip-note, .ip-lab small { color: #58544c; font-size: .96rem }
  .ip-lab { margin-block: 2rem; padding: clamp(.9rem,3vw,1.6rem); background: #faf5ea; border-radius: 12px; border-top: 4px solid #e5a300; scroll-margin-top: 100px }
  .post-content .ip-prompt { margin: 1.6rem 0; padding: 0; text-align: left }
  .post-content .ip-prompt h3 { margin: 0 0 .65rem; font-size: 1.2rem }
  .post-content .ip-prompt p { margin: 0; text-align: left }
  .post-content .ip-prompt .ip-copy { margin-top: .65rem; font-size: .95rem }
  .post-content .ip-grid h3 { border-left: none }
  .ip-take, .ip-words tbody td:first-child { font-weight: 700; color: #704900 }
  .post-content .ip-grid, .post-content .ip-lab { text-align: left }
  @media (max-width: 640px) {
    .post-content .ip-pairs { grid-template-columns: 1fr }
    .post-content .ip-grid { gap: .5rem }
    .ip-grid > section { padding: .65rem }
    .post-content .ip-grid h3 { font-size: 1rem }
    .ip-grid small { font-size: .875rem }
  }
  @media (max-width: 359px) { .post-content .ip-grid { grid-template-columns: 1fr } }
  .article-header h1 { font-size: clamp(1.5rem, 8.5vw, 2.2rem); max-width: 19.5em; line-height: 1.25; word-break: auto-phrase; text-wrap: wrap }
  @media (max-width: 767px) { .article-header h1 { max-width: 9.75em } }
---

「最棒」我會講。「最牛逼」、「最屌炸天」，這兩個我就很少用了。

看到有人把這三個詞一口氣塞進給 AI 的指令裡，我第一個念頭是，**如果 AI 真的吃這一套，那我是不是該學一下？**

<figure class="ip-fig">
  <a class="portfolio-lightbox" data-gallery="ai-prompt-intj" data-type="image" href="{{ '/assets/img/technical/ai-prompt-intj/xanderwow.png' | relative_url }}"><img {% include flickr/source.html image="/assets/img/technical/ai-prompt-intj/xanderwow.png" sizes="(max-width: 767px) 96vw, 720px" %} width="1570" height="922" alt="Xanderwow 請 AI 對齊線上版本，做出最棒、最牛逼、最屌炸天的版本，還交代改之前要備份。AI 回應會先驗證能否復原。"></a>
  <figcaption><a href="https://x.com/Xanderwow_A/status/2131549438036590760">Xanderwow 在 X 貼出的對話</a>，點圖可放大。換成繁體來讀，他要「最棒的、最牛逼的、最屌炸天的、最 tm 無敵的版本」。我最在意的是前三個詞。往下看，還交代了手機和電腦都要好用、動手前要備份。</figcaption>
</figure>

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>「最牛逼」會贏「最棒」嗎？</strong>我還沒找到能分出高下的實測。</li>
    <li><strong>先挑一句你會說的話。</strong>希望別人挑不出毛病，可以試「無懈可擊」。想讓人第一眼就「哇」一聲，試試「驚為天人」。</li>
    <li><strong>想看做法和證據，</strong>我有時會在指令最後加上「要可落地實證的」。拿到回答，再看它到底驗證了什麼。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="本文大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">挑一句你會說的話</span>
      <ol class="article-toc-items">
        <li><a href="#first">「最棒、最牛逼、最屌炸天」各在強調什麼？</a></li>
        <li><a href="#words">台灣版提示詞小抄</a></li>
        <li><a href="#compose">你最在意什麼？四段可以直接複製的提示詞</a></li>
        <li><a href="#more">從作品品質、讀者反應和對象挑詞</a></li>
        <li><a href="#empirical">我為什麼加上「要可落地實證的」？</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">怎麼知道有沒有效？</span>
      <ol class="article-toc-items">
        <li><a href="#finish">AI 做到哪一步才算完成？</a></li>
        <li><a href="#papers">換幾個字，研究測出了什麼差別？</a></li>
        <li><a href="#references">參考資料</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 「最棒、最牛逼、最屌炸天」各在強調什麼？ {#first}

我拿 Xanderwow 那段改程式的指令問 ChatGPT，叫 AI 做出「牛逼」的東西，真的有用嗎？

ChatGPT 把整段話拆成十項。**第三列剛好是我最想知道的，偏偏那一格寫著「不確定」。** 表裡的「高」和「中」都是 ChatGPT 的估計，沒有實測分數。

<table class="ip-breakdown" aria-label="ChatGPT 對十項指令的預期效益，未實測">
  <thead><tr><th scope="col">指令重點</th><th scope="col">效益估計</th><th scope="col">理由</th></tr></thead>
  <tbody>
    <tr><td>跟線上版本直接對齊</td><td>高</td><td>知道從哪個版本開始改。</td></tr>
    <tr><td>按你說的來改</td><td>高</td><td>同意照先前的提案動手。</td></tr>
    <tr><td>最棒、最牛逼、最屌炸天</td><td>不確定</td><td>期望很高，沒說怎樣才算好。</td></tr>
    <tr><td>不需要停下來問我</td><td>高</td><td>讓 AI 自己決定下一步。</td></tr>
    <tr><td>不需要想這麼多</td><td>可能有反效果</td><td>可能連必要的檢查都省了。</td></tr>
    <tr><td>一輪做不完就兩輪接著做</td><td>高</td><td>要求接著做，能否繼續仍受工具限制。</td></tr>
    <tr><td>做到你覺得太牛逼了</td><td>中低</td><td>缺少明確的停止條件。</td></tr>
    <tr><td>手機和電腦都要好用</td><td>高</td><td>點出兩種都得顧到的裝置。</td></tr>
    <tr><td>能撐得住這麼多人一起玩</td><td>中</td><td>還少一個數字。同時幾人？</td></tr>
    <tr><td>動手前先備份伺服器上的版本</td><td>高</td><td>改壞了有機會還原。</td></tr>
  </tbody>
</table>

「手機和電腦都要好用」有幫助，這我懂。可是第三列把三個詞放在一起評，我還是不知道，**其他字都不動，光把「最棒」換成「最牛逼」，會有差嗎？**

我接著問 ChatGPT，台灣社群有人測過，哪種說法最能讓 AI 做得更好嗎？換成我平常會用的詞，我想試試「無懈可擊」、「完美到讓我害怕」，甚至「連女高中生都覺得好」。

ChatGPT 沒拿出能分出勝負的實測。不過，它把「最棒、最牛逼、最屌炸天」拆開來解釋，倒讓我想到，這三個詞可能各自代表一種期待。

<figure class="ip-fig">
  <picture><source media="(max-width: 640px)" srcset="{{ '/assets/img/diagrams/ai-prompt-intj-venn-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/diagrams/ai-prompt-intj-venn.svg' | relative_url }}" width="760" height="508" alt="最棒看整體品質，最牛逼看能力與競爭力，最屌炸天看創意與震撼感。三者都想要超越預期的作品。"></picture>
  <figcaption>想把每個細節都做好，和想讓人第一眼就驚豔，可能會選不同的詞。三個圓交會的地方，是三種說法都想要的「超越預期」。</figcaption>
</figure>

如果你跟我一樣，很少說「牛逼」或「屌炸天」，可以試試 ChatGPT 提的這兩組。

<div class="ip-pairs">
  <div><strong>把驚喜拉到最高</strong><span class="ip-take">最頂、最神、最令人驚豔</span><p>三個詞都在往上加強語氣。想看它敢把創意推多遠，可以試這組。</p></div>
  <div><strong>一次交代三種期待</strong><span class="ip-take">無懈可擊、驚為天人、足以封神</span><p>先問有沒有破綻，再問第一眼驚不驚豔，最後問過一陣子還記不記得。</p></div>
</div>

拿第二組來說，一件作品可以挑不出毛病，看完卻沒留下印象。也可以第一眼讓我「哇」一聲，第二眼就發現它做錯了。難怪只講「最棒」，我還是得解釋自己在意哪一種好。

## 台灣版提示詞小抄 {#words}

想看 AI 放手發揮，先看「把語氣加重」。已經有初稿、想找出還能改的地方，我會從「把細節做好」開始挑。

每個詞下面是我對語氣的解讀，還沒逐一實測。

<div class="ip-grid">
  <section><h3><span aria-hidden="true">✦</span>把語氣加重</h3>
    <p><span class="ip-take">最牛逼</span><small>想看它秀一手</small></p>
    <p><span class="ip-take">最屌炸天</span><small>想讓人第一眼就驚呼</small></p>
    <p><span class="ip-take">超神</span><small>想看超出預期的表現</small></p>
    <p><span class="ip-take">猛到不行</span><small>強調力道和氣勢</small></p>
    <p><span class="ip-take">完美到讓我害怕</span><small>想看它多想到哪一步</small></p>
  </section>
  <section><h3><span aria-hidden="true">◇</span>把細節做好</h3>
    <p><span class="ip-take">無懈可擊</span><small>挑出漏洞和例外</small></p>
    <p><span class="ip-take">登峰造極</span><small>把一種技巧推到極致</small></p>
    <p><span class="ip-take">鬼斧神工</span><small>注意質感與工藝</small></p>
    <p><span class="ip-take">精雕細琢</span><small>反覆修小地方</small></p>
    <p><span class="ip-take">教科書等級</span><small>讓別人能照著學</small></p>
  </section>
  <section><h3><span aria-hidden="true">◎</span>跟同類作品比</h3>
    <p><span class="ip-take">封神之作</span><small>留下代表作</small></p>
    <p><span class="ip-take">殿堂級</span><small>追求經典與成熟感</small></p>
    <p><span class="ip-take">業界天花板</span><small>拿同類頂尖作品來比</small></p>
    <p><span class="ip-take">降維打擊</span><small>換個方法拉開差距</small></p>
    <p><span class="ip-take">世界級代表作</span><small>把眼光放到國際同類作品</small></p>
  </section>
  <section><h3><span aria-hidden="true">♡</span>想像讀者反應</h3>
    <p><span class="ip-take">驚為天人</span><small>讓人第一眼就意外</small></p>
    <p><span class="ip-take">嘆為觀止</span><small>用規模或細節讓人佩服</small></p>
    <p><span class="ip-take">令人起雞皮疙瘩</span><small>追求情緒張力</small></p>
    <p><span class="ip-take">讓人忍不住分享</span><small>把重點濃縮成一眼能懂的內容</small></p>
    <p><span class="ip-take">讓人不敢相信是 AI 做的</span><small>少一點制式口吻</small></p>
  </section>
</div>

## 你最在意什麼？四段可以直接複製的提示詞 {#compose}

先寫下你要 AI 做的事，再挑一段接在後面。如果你看完初稿，只想回一句「再好一點」，不妨先想想，這次最想改的是哪裡？

<section class="ip-prompt">
  <h3>兼顧細節與創意</h3>
  <p>我要一份無懈可擊、驚為天人、足以封神的作品。請先想一個出乎意料、又切合主題的做法，讓人看完隔天還記得。做完後，換個角度，挑出最容易被人質疑的地方。假如最吸睛的那一點剛好也是最大的破綻，請想辦法保留驚喜，把破綻補好，再給我完整成品。</p>
</section>

<section class="ip-prompt">
  <h3>交出去經得起挑剔</h3>
  <p>請把這份成果精雕細琢到無懈可擊。假設明天要交給一個專挑毛病的人，他最可能追問哪三件事？請對照我給的資料逐一檢查，能修正的先修好。我要可落地實證的，請在成品後面列出你實際核對過的內容、依據，以及還缺哪些資料才能確認。</p>
</section>

<section class="ip-prompt">
  <h3>讓人看完想轉傳</h3>
  <p>我要最頂、最神、最令人驚豔的版本。想像有人看完，馬上想傳給一位朋友。他會傳給誰？會順手加上哪一句話？請抓住那個值得分享的理由，讓人一眼就看懂，也能用自己的話講給別人聽。保留會影響判斷的重要前提，別為了吸睛把話說滿。直接給我完成版。</p>
</section>

<section class="ip-prompt">
  <h3>想看 AI 多做一步</h3>
  <p>我要最牛逼、完美到讓我害怕的版本。請想像我拿到成品後，下一步會做什麼？哪個地方最可能讓我卡住，得回頭再問你一次？請在原本的需求範圍內，把那個麻煩一起解決。交付成品時，用一句話告訴我，你替我省了哪一步。如果需要我做決定，請留下選項讓我選。</p>
</section>

## 從作品品質、讀者反應和對象挑詞 {#more}

「無懈可擊」講的是作品，「完美到讓我害怕」講的是我的反應。如果改成「連高中生都能看懂」，問的又是另一件事。誰要看？我希望他看完能做什麼？

左欄是可以放進提示詞的說法，右欄是我對回答可能怎麼變的推測。

### 想讓作品更好，哪裡要更好？ {#quality}

「超神、超猛」聽起來像朋友看完成品的反應。「頂尖水準、超乎預期」比較像工作上的評語。換詞前，我會先想清楚，想改的是 AI 說話的口氣，還是它交出來的作品？

<table class="ip-words"><thead><tr><th scope="col">你想說的話</th><th scope="col">可能的效果（推測）</th></tr></thead>
<tbody>
<tr><td>超猛</td><td>可能特別強調哪一步最厲害，語氣也更口語。</td></tr>
<tr><td>頂尖水準</td><td>可能從完整度、專業度和可靠度來說明成果。</td></tr>
<tr><td>最棒</td><td>口氣很正面，但可能只替原稿潤飾幾句。</td></tr>
<tr><td>最牛逼</td><td>可能想秀一手，端出沒人要求的新功能。</td></tr>
<tr><td>超神</td><td>可能多給一個出乎意料的解法，也可能只是把成果誇得很神。</td></tr>
<tr><td>最屌炸天</td><td>文案可能更敢用誇張比喻，畫面也可能塞滿特效。</td></tr>
<tr><td>無懈可擊</td><td>可能主動找漏洞、列例外，連原本沒寫的限制都補上。</td></tr>
<tr><td>教科書等級</td><td>可能從定義講起，補例子、步驟和常見錯誤。想要短答時會嫌它太長。</td></tr>
<tr><td>鬼斧神工</td><td>可能把心力放在材質、光影和細部紋理。</td></tr>
<tr><td>封神之作</td><td>可能替整件作品找一個讓人記得住的主題，口氣也容易變得很隆重。</td></tr>
<tr><td>無敵</td><td>可能強調優勢，對缺點輕輕帶過。</td></tr>
<tr><td>登峰造極</td><td>可能把一種技巧發揮到極致，犧牲簡單易懂。</td></tr>
<tr><td>出神入化</td><td>可能多花篇幅描寫手法怎麼變化、怎麼銜接。</td></tr>
<tr><td>嘆為觀止</td><td>可能擴大場面、加強規模感。</td></tr>
<tr><td>驚為天人</td><td>可能把最令人意外的畫面或結論提前。</td></tr>
<tr><td>神作</td><td>可能把開頭、結尾和整體風格修得更一致。</td></tr>
<tr><td>天花板等級</td><td>可能找同類作品當標竿。記得看它拿誰來比。</td></tr>
<tr><td>降維打擊</td><td>可能換個角度跟同類競爭，也可能刻意把對手寫弱。</td></tr>
<tr><td>殿堂級</td><td>可能採用比較典雅、莊重的風格，少了日常口吻。</td></tr>
</tbody></table>



### 想讓人看完有什麼反應？ {#reaction}

把「完美到讓我害怕」換成「好到讓人忍不住截圖分享」，連我會怎麼檢查成品都跟著變了。想讓人截圖，我會看一張圖能不能講清楚。想讓人掏錢，我得知道它替人解決了什麼麻煩。

<table class="ip-words"><thead><tr><th scope="col">你想說的話</th><th scope="col">可能的效果（推測）</th></tr></thead>
<tbody>
<tr><td>完美到讓我害怕</td><td>可能多想到一個你沒交代的細節，也可能把小事做得太複雜。</td></tr>
<tr><td>好到讓我不敢相信這是 AI 做的</td><td>可能少用制式說法，多寫具體的人、事、物。留意它有沒有自己編故事。</td></tr>
<tr><td>好到讓競爭對手感到壓力</td><td>可能突出別人做不到的事。比較前要先給它對手的資料。</td></tr>
<tr><td>好到讓人忍不住截圖分享</td><td>可能把重點收成一張對照圖或一句短話，小心它順手刪掉重要前提。</td></tr>
<tr><td>好到讓資深工程師挑不出毛病</td><td>可能補上錯誤處理和測試。列出測法跟真的跑過，差了一步。</td></tr>
<tr><td>好到讓人願意付費使用</td><td>可能更在意替人省下多少時間。願不願意付錢，還是得問買的人。</td></tr>
<tr><td>好到讓人忘記這只是一個 side project</td><td>可能把個人小作品當正式產品來做，連第一次使用的引導都補齊。</td></tr>
<tr><td>好到讓我重新思考 AI 的能力上限</td><td>可能多試幾條不同的解題路線，也容易高估自己做得到的事。</td></tr>
<tr><td>好到讓使用者捨不得關掉</td><td>可能加進互動、探索或下一步，也可能讓人更難離開。</td></tr>
<tr><td>好到可以直接拿去參加國際競賽</td><td>可能把成果整理成評審看得懂的展示。沒給評分表，它只能猜。</td></tr>
</tbody></table>

### 想讓誰覺得好？ {#audience}

「連高中生都能看懂」跟「連女高中生都覺得好」，我在意的是「能看懂」跟「覺得好」的差別。「能看懂」至少可以請讀者讀完講給我聽。「覺得好」呢？哪一位？我問過她了嗎？

<table class="ip-words"><thead><tr><th scope="col">你想說的話</th><th scope="col">可能的效果（推測）</th></tr></thead>
<tbody>
<tr><td>連高中生都能看懂</td><td>可能先舉生活例子，再解釋術語。</td></tr>
<tr><td>連資深教授都覺得有深度</td><td>可能補上研究脈絡、反例和限制。引用的論文仍要核對。</td></tr>
<tr><td>連矽谷工程師都想看原始碼</td><td>可能把技術上最巧妙的一步攤開來講。</td></tr>
<tr><td>連 Apple 的設計師都會欣賞</td><td>可能收斂配色、統一間距和按鈕樣式。</td></tr>
<tr><td>連投資人都想進一步了解</td><td>可能先談誰會買、需求多大、有哪些證據。</td></tr>
<tr><td>連原本沒興趣的人都會愛上</td><td>可能把專有名詞往後挪，先從讀者遇過的麻煩寫起。</td></tr>
<tr><td>連女高中生都覺得好</td><td>可能套用對年齡和性別的刻板印象。這句最容易猜錯你心裡的「好」。</td></tr>
</tbody></table>



## 我為什麼加上「要可落地實證的」？ {#empirical}

遇到 AI 跟我說「這樣做會更好」，我還有個問題。**你怎麼知道？**

看完 [lauren（@poteto）這篇貼文](https://x.com/poteto/status/2127183911050690606)，我後來下指令時，有時會加一句「**要可落地實證的**」。

<figure class="ip-fig ip-tweet">
  <a href="https://x.com/poteto/status/2127183911050690606"><img src="{{ '/assets/img/technical/ai-prompt-intj/poteto.png' | relative_url }}" width="1100" height="642" alt="lauren 在 X 上分享兩句提示詞，be empirical 和 prove empirically。"></a>
  <figcaption>截自 <a href="https://x.com/poteto/status/2127183911050690606">@poteto 的原貼文</a>。她分享的是用法，貼文裡沒有放前後對照。</figcaption>
</figure>

她說，在提示詞裡撒一點「empirical(ly)」，簡直像開了外掛。empirical 講的是根據實際觀察或實驗來判斷。

她舉了兩種寫法。我的理解是，「be empirical」要 AI 根據觀察來回答。「prove empirically」更進一步，要 AI 拿出證據。

「可落地」是我加的。我還想知道，手邊有的工具和資料，夠不夠我真的試一次。

<table class="ip-words"><thead><tr><th scope="col">你想說的話</th><th scope="col">可能的效果（推測）</th></tr></thead>
<tbody>
<tr><td>be empirical</td><td>要求用觀察或資料回答，可能少講幾句憑直覺的推測。</td></tr>
<tr><td>prove empirically</td><td>要求拿出驗證過程。它可能提出實驗方法，未必有條件執行。</td></tr>
<tr><td>要可落地實證的</td><td>同時追問做法和證據。你可以檢查它有沒有說清楚誰能做、做完怎麼知道有用。</td></tr>
</tbody></table>

最好笑的是，有人當場就用了。

[Dan McAteer](https://x.com/daniel_mac8/status/2127192829579375006) 在底下反問，翻成中文大概是這樣。

> 你有什麼實證證據，可以支持這個說法嗎？

Dan 這一問正好問中我想知道的事。說「加了這個詞，效果很好」，那就把沒加的那份也拿出來。**同一個問題、同一個模型，讓我看看兩份答案到底差在哪裡。** 有沒有多一筆能核對的資料？還是只在開頭多了「根據實證」四個字？

同一句問兩次，答案也可能不同。看一次能找出差異，還不能斷定是那幾個字的功勞。

## AI 做到哪一步才算完成？ {#finish}

如果 AI 回你「我會驗證」，你會把這句話當成證據嗎？

回頭看 Xanderwow 的截圖。他只要求「在改之前備份一下」，AI 多答應了一件事，**驗證備份能不能還原。** 截圖裡看得到承諾，還看不到還原結果。

再往前讀，還有四個字很容易漏掉。「按你說的」。前面可能已經談過改法，截圖沒拍到那一段。單憑這張圖，很難知道是哪句話讓 AI 想到要驗證備份。

假設你請 AI 做網站，下面三種做法，你最放心讓它在哪一步停下來？

<figure class="ip-fig">
  <a class="portfolio-lightbox" data-gallery="ai-prompt-intj" data-type="image" href="{{ '/assets/img/technical/ai-prompt-intj/three-paths.svg' | relative_url }}"><picture><source media="(max-width: 640px)" srcset="{{ '/assets/img/technical/ai-prompt-intj/three-paths-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/ai-prompt-intj/three-paths.svg' | relative_url }}" width="720" height="748" alt="第一條路做完就交付。第二條路多了美化和優化，卻不知道何時該停。第三條路先研究、實作，再測試，沒通過就回去改，通過才交付。"></picture></a>
  <figcaption>看兩條虛線往哪裡走。第二條路還可以繼續改，第三條路則有明確的理由要回去改。這是工作方式的示意圖，點圖可放大。</figcaption>
</figure>

第二條路卡在「夠不夠牛逼」。第三條路就能一項一項驗。做網站，可以拿手機試試選單打不打得開。換成截圖裡的備份，就看在測試環境能不能還原。還原後，原本的資料還在嗎？

開頭那張表還有一句「不需要停下來問我」。要讓 AI 自己決定到什麼程度？把這一點也算進來，就有了這道「牛逼公式」。交代工作前，我會先問自己四個問題。

<div class="ip-lab">
  <strong>品質期待 × 自主決定 × 驗收標準 × 反覆改善</strong>
  <ol><li>哪件事最值得花力氣？</li><li>哪些事可以直接做，哪些得先問我？</li><li>拿什麼證明真的做到了？</li><li>沒通過，要回去改哪一步？</li></ol>
  <small>乘號只幫忙記住四件事，沒有拿來算分。</small>
</div>

## 換幾個字，研究測出了什麼差別？ {#papers}

有研究量到換詞會改變答對率。但從「有差」到「哪個詞能讓 AI 變厲害」，中間還差了一步。你得先看研究換掉的是哪些字。

### 換詞掉了 9.3 個百分點，為什麼還回答不了「最牛逼」這題？

Kostić 等人在 2026 年發表的《Same Meaning, Different Scores》，讓 23 個大型語言模型做三套測驗，分別改詞、改句型，看分數怎麼變。把意思盡量保留，只換個說法就讓模型表現改變，研究者稱為提示詞敏感度。[[1]](https://aclanthology.org/2026.lrec-1.363.pdf)

拿多科選擇題測驗 MMLU（Massive Multitask Language Understanding）來看，GPT-5-mini 的原題答對率是 80.0%。換詞掉了 9.3 個百分點，改句型掉了 1.8 個百分點。

<figure class="ip-fig">
  <a class="portfolio-lightbox" data-gallery="ai-prompt-intj" data-type="image" href="{{ '/assets/img/technical/ai-prompt-intj/wording.svg' | relative_url }}"><img src="{{ '/assets/img/technical/ai-prompt-intj/wording.svg' | relative_url }}" width="1200" height="684" alt="GPT-5-mini 在 MMLU 原題答對率 80.0%，改句型約 78.2%，換詞約 70.7%。"></a>
  <figcaption>論文表 2 的正數代表掉分。用原分 80.0 分別減去 1.8 和 9.3，得到圖中的兩個估計值。這張圖只看一個模型的一套考題。<a href="https://aclanthology.org/2026.lrec-1.363.pdf#page=5">看原表</a></figcaption>
</figure>

這跟把「最棒」換成「最牛逼」有什麼不同？看論文圖 2，研究者連考題裡的專有名詞都換了。考馬斯洛的那一題，連正確選項「需求層次」（Hierarchy of needs）都改成了「必需品的梯子」（Ladder of necessities，照字面翻）。如果我出考題，把你背熟的專有名詞也換掉，你大概會先來找我理論。[[1]](https://aclanthology.org/2026.lrec-1.363.pdf)

還有一篇更接近 Xanderwow 截圖裡的工作。Ma 等人用 14 個模型做 Python 程式題，改變描述需求的情緒和說話方式，再把程式拿去跑測試。他們發現，原本答得好、換個說法還能答得穩，是兩件得分開看的事。作者也寫明了限制，這批題目用的是英文。[[2]](https://arxiv.org/html/2509.13680v1)

至於中、英、日文都有測的 Yin 等人，研究的是講話客不客氣。這裡還有一個我覺得很好笑的差別。**「你很爛」是在罵 AI，「幫我做一個很牛逼的版本」是在誇一個還沒做出來的東西。** 拿前一種語氣的研究來回答後一個問題，差得有點遠。[[3]](https://aclanthology.org/2024.sicon-1.2/)

所以，「最牛逼」會比「最棒」好嗎？目前我沒看到足以分出高下的證據。兩句我都聽得懂，也都不知道要做到哪裡才算數。

要是換我來驗收，我更想看 AI 答應的那次還原測試。

假如它真的試著還原，發現少備份了一個檔案，趕在上線前補好，再把還原成功的畫面拿給我看，我大概就會脫口而出。

「牛逼。」

## 參考資料 {#references}

資料查核日為 2026 年 12 月 12 日。

- **[1]** [Kostić 等人，Same Meaning, Different Scores（LREC 2026，圖 2、表 2）](https://aclanthology.org/2026.lrec-1.363.pdf)
- **[2]** [Ma 等人，Prompt Stability in Code LLMs（2025 年預印本，第 3 至 5 節）](https://arxiv.org/html/2509.13680v1)
- **[3]** [Yin 等人，Should We Respect LLMs?（SICon 2024）](https://aclanthology.org/2024.sicon-1.2/)

<p class="ip-note"><a href="{{ '/assets/img/technical/ai-prompt-intj/word-bank.png' | relative_url }}" download>下載台灣版提示詞小抄（20 個詞）</a></p>

<div id="ip-status" role="status" aria-live="polite"></div>
<script>
(() => {
  const flow = document.querySelector('.post-content img[src$="/three-paths.svg"]');
  if (flow) {
    const source = flow.closest('picture').querySelector('source');
    const mobile = window.matchMedia(source.media);
    const syncFlow = () => {
      flow.closest('a').href = mobile.matches ? source.srcset : flow.src;
    };
    syncFlow();
    mobile.addEventListener('change', syncFlow);
  }
  const status = document.getElementById('ip-status');
  let timer;
  async function copy(text, node) {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = '已複製這段提示詞';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(node);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = '已選取文字，請手動複製';
    }
    timer = setTimeout(() => { status.textContent = ''; }, 2200);
  }
  for (const section of document.querySelectorAll('.ip-prompt')) {
    const prompt = section.querySelector('p');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ip-copy';
    button.textContent = '複製這段';
    button.setAttribute('aria-label', '複製這段「' + section.querySelector('h3').textContent + '」');
    button.addEventListener('click', () => copy(prompt.textContent, prompt));
    section.append(button);
  }
})();
</script>
