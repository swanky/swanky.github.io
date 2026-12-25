---
title: "AI 提示詞寫「最牛逼」會比「最棒」好嗎？台灣版提示詞小抄"
seo_title: "AI 提示詞怎麼寫？從「最牛逼」到「要可落地實證的」，台灣人的繁中 Prompt 小抄"
date: 2026-12-12
last_modified_at: 2026-12-18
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
keywords: AI 提示詞, Prompt, empirical, empirically, Rageprompting, 無懈可擊, 最牛逼, 繁體中文, 史旺基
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
  .post-content .ip-prompt .ip-try { display: inline-block; margin-left: 1rem; padding: .65rem 0; font-size: .95rem; text-decoration: underline; text-underline-offset: .22em }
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
  .post-content .ip-lines { margin: 1.1rem 0; padding-left: 1.4em; text-align: left }
  .post-content .ip-lines li { margin: .5rem 0; line-height: 1.75 }
  .post-content :is(.ip-22,.ip-pilot) { display: table; table-layout: fixed; width: 100%; margin: 1.2rem 0 }
  .post-content :is(.ip-22,.ip-pilot) :is(th,td) { font-size: 1rem; line-height: 1.6; text-align: left; vertical-align: top; padding: .6em .5em; white-space: normal; min-width: 0; letter-spacing: normal; overflow-wrap: anywhere }
  .ip-22 thead td, .ip-22 tbody th { width: 22% }
  .ip-22 strong { display: block; color: #704900 }
  .post-content .ip-pilot :is(th,td):not(:first-child) { text-align: center; width: 13% }
  .post-content .ip-pilot tbody tr.ip-key td, .post-content .ip-pilot tbody tr.ip-key th { background: #fff1cb; color: #604000; font-weight: 700 }
  .post-content .ip-pilot--named :is(th,td):not(:first-child) { width: 17.5% }
  .ip-deep { margin: 1.4rem 0; padding: .8rem 1rem; border: 1px solid var(--c-line); border-radius: 10px; background: white; text-align: left }
  .ip-words td small { display: block; margin-top: .3rem; font-weight: 400; font-size: .9rem; color: #59544e }
  .post-content .ip-orig { margin: .8rem 0; padding: 0 0 0 .9rem; border-left: 3px solid var(--c-line); font-size: .96rem; line-height: 1.65 }
  .post-content .ip-orig ul { padding-left: 1.2em; margin: .5rem 0 }
  .post-content .ip-orig li { margin: .35rem 0 }
  .ip-deep summary { cursor: pointer; font-weight: 700; color: #704900; min-height: 32px }
  .post-content .ip-deep p { margin: .7rem 0 0; text-align: left }
  @media (max-width: 640px) {
    .post-content :is(.ip-22,.ip-pilot) :is(th,td) { font-size: .94rem; padding: .5em .3em }
  }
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
    <li><strong>對 AI 咆哮（Rageprompting）有用嗎？</strong>我試了，加狠話沒有讓 AI 修得更好。它其實看到了別的問題，只是覺得沒被授權。與其用吼的，不如多說一句「發現別的問題，也一起修」。只測了一題、一個模型。</li>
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
        <li><a href="#rage">從「最牛逼」到 Rageprompting：對 AI 咆哮真的有用嗎？</a></li>
        <li><a href="#rage-prompts">想吼得有用？三段可以直接複製的暴走提示詞</a></li>
        <li><a href="#rage-evidence">把粗話和情緒拿掉，成果會一樣好嗎？</a></li>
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
  <picture><source media="(max-width: 640px)" srcset="{{ '/assets/img/diagrams/ai-prompt-intj-venn-mobile.svg' | relative_url }}" width="400" height="408"><img src="{{ '/assets/img/diagrams/ai-prompt-intj-venn.svg' | relative_url }}" width="760" height="508" alt="最棒看整體品質，最牛逼看能力與競爭力，最屌炸天看創意與震撼感。三者都想要超越預期的作品。"></picture>
  <figcaption>想把每個細節都做好，和想讓人第一眼就驚豔，可能會選不同的詞。三個圓交會的地方，是三種說法都想要的「超越預期」。</figcaption>
</figure>

如果你跟我一樣，很少說「牛逼」或「屌炸天」，可以試試 ChatGPT 提的這兩組。

<div class="ip-pairs">
  <div><strong>把驚喜拉到最高</strong><span class="ip-take">最頂、最神、最令人驚豔</span><p>三個詞都在往上加強語氣。想看它敢把創意推多遠，可以試這組。</p></div>
  <div><strong>一次交代三種期待</strong><span class="ip-take">無懈可擊、驚為天人、足以封神</span><p>先問有沒有破綻，再問第一眼驚不驚豔，最後問過一陣子還記不記得。</p></div>
</div>

拿第二組來說，一件作品可以挑不出毛病，看完卻沒留下印象。也可以第一眼讓我「哇」一聲，第二眼就發現它做錯了。難怪只講「最棒」，我還是得解釋自己在意哪一種好。

## 台灣版提示詞小抄 {#words}

常回來找這幾句？我把原文七段收進了[台灣版提示詞小抄工具]({{ '/education/ai/prompt-cheatsheet/' | relative_url }})。可以按任務搜尋、依模型調整，也可以把最常用的那句存起來。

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
  <a class="portfolio-lightbox" data-gallery="ai-prompt-intj" data-type="image" href="{{ '/assets/img/technical/ai-prompt-intj/three-paths.svg' | relative_url }}"><picture><source media="(max-width: 640px)" srcset="{{ '/assets/img/technical/ai-prompt-intj/three-paths-mobile.svg' | relative_url }}" width="360" height="786"><img src="{{ '/assets/img/technical/ai-prompt-intj/three-paths.svg' | relative_url }}" width="720" height="748" alt="第一條路做完就交付。第二條路多了美化和優化，卻不知道何時該停。第三條路先研究、實作，再測試，沒通過就回去改，通過才交付。"></picture></a>
  <figcaption>看兩條虛線往哪裡走。第二條路還可以繼續改，第三條路則有明確的理由要回去改。這是工作方式的示意圖，點圖可放大。</figcaption>
</figure>

第二條路卡在「夠不夠牛逼」。第三條路就能一項一項驗。做網站，可以拿手機試試選單打不打得開。換成截圖裡的備份，就看在測試環境能不能還原。還原後，原本的資料還在嗎？

開頭那張表還有一句「不需要停下來問我」。要讓 AI 自己決定到什麼程度？把這一點也算進來，就有了這道「牛逼公式」。交代工作前，我會先問自己四個問題。

<div class="ip-lab">
  <strong>品質期待 × 自主決定 × 驗收標準 × 反覆改善</strong>
  <ol><li>哪件事最值得花力氣？</li><li>哪些事可以直接做，哪些得先問我？</li><li>拿什麼證明真的做到了？</li><li>沒通過，要回去改哪一步？</li></ol>
  <small>乘號只幫忙記住四件事，沒有拿來算分。</small>
</div>

## 從「最牛逼」到 Rageprompting：對 AI 咆哮真的有用嗎？ {#rage}

這篇文章貼出去的那天深夜，lauren 又發了一則。第一句是「rageprompt like a super overlord」，像個超級霸主一樣，對 AI 暴走下令。[[4]](https://x.com/poteto/status/2131783153215766591)

我才剛寫完「最牛逼」會不會比「最棒」好，她直接改用吼的。

<figure class="ip-fig">
  <a class="portfolio-lightbox" data-gallery="ai-prompt-intj" data-type="image" href="{{ '/assets/img/technical/ai-prompt-intj/command-center.jpg' | relative_url }}"><img {% include flickr/source.html image="/assets/img/technical/ai-prompt-intj/command-center.jpg" sizes="(max-width: 767px) 96vw, 720px" %} width="1536" height="1024" alt="史旺姬把擴音器接上控制台，金色線路通往五個同時開工的機器人、兩個敲打樣品的測試機器人、效能儀表板和一張打了勾也打了叉的驗收表。機械牛戴著耳機坐在一旁。"></a>
  <figcaption>情境示意，點圖可放大。封面那張圖裡，史旺姬拿擴音器對著機械牛喊。這次擴音器接上了控制台，聲音分給五個同時開工的機器人、兩個專門搞破壞的測試員、一面效能儀表板，還有一張打了勾也打了叉的驗收表。</figcaption>
</figure>

### Rageprompting 這個詞從哪來？ {#rage-origin}

台灣時間 12 月 12 日晚上，實況主 xQc 說他把 token（AI 服務的計費額度）燒光了，隔天要「只靠 rageprompting 和 swarming」做一款遊戲，零知識、零行程式碼。[[5]](https://x.com/xQc/status/2131734152277905910) swarming 指一次放出一大群 AI 代理人（agent，能自己動手執行工作的 AI）同時做事。一個小時後，X 上的 Grummz 轉貼說，xQc 替自己的做法發明了一個新詞。[[6]](https://x.com/Grummz/status/2131749774215057552)

這個詞其實早一點就有人用了。做 AI 對話分析工具的 Agnost AI，在 11 月 19 日的文章裡把 rage prompt 定義成「AI 搞砸之後，使用者丟過去的那句氣話」，例如全部大寫的「照我說的做」。常常這樣罵，就叫 rageprompting。他們還做了一個排行榜，比誰罵得最兇，自己也註明分數只是好玩。[[7]](https://dev.to/shubhampalriwala/what-are-rage-prompts-rageprompting-in-ai-chat-explained-85b)

同一個詞，兩種用法。Agnost 講的是事後出氣，xQc 和 lauren 講的是一開始就用吼的下指令。這一節談後面這種。

lauren 的貼文比 xQc 那則晚三個多小時，舉的例子全是做遊戲。我的解讀是，她在接 xQc 的話。

### 她實際吼了什麼？ {#rage-lines}

<figure class="ip-fig ip-tweet">
  <a class="portfolio-lightbox" data-gallery="ai-prompt-intj" data-type="image" href="{{ '/assets/img/technical/ai-prompt-intj/poteto-rageprompt.png' | relative_url }}"><img src="{{ '/assets/img/technical/ai-prompt-intj/poteto-rageprompt.png' | relative_url }}" width="1198" height="2816" loading="lazy" alt="lauren 在 X 的貼文。第一行是 rageprompt like a super overlord，接著七條對 AI 下的指令，最後列出 28 個遊戲設計用語。"></a>
  <figcaption>截自 <a href="https://x.com/poteto/status/2131783153215766591">@poteto 的原貼文</a>，台灣時間 2026 年 12 月 13 日凌晨發布，點圖可放大。截圖時間是同一天早上。</figcaption>
</figure>

貼文有七條指令。下面是我的翻譯，粗話換成比較能見人的說法。

<ol class="ip-lines">
  <li>開一狗票 agent，同時煮出五個版本的遊戲。留最好的，其他刪掉。</li>
  <li>派一萬個沒有畫面的機器人玩家去地圖上搗亂，直到有人穿牆、複製道具，或把伺服器弄當機。每次當機都存成可以重播的種子（一組能重現同一局的起始數字），一萬個全過才准停。</li>
  <li>狠狠地放機器人下去，用最噁心的老鼠打法玩一千場。找出每一種賴皮戰術，把無聊的那些修掉。</li>
  <li>努力度開到最大。找出戰利品和撤離（帶著戰利品離開地圖）流程裡每一條沒明講的不變量（不能複製道具、不能卡死、不能掉出地圖外）。證明它們成立，不然就交一個反例給我。不准出錯。</li>
  <li>把每個鳥 bug 都變成永久的性質測試，下一批 agent 就沒辦法再把它弄回來。</li>
  <li>在市中心生出兩百台會爆炸的車，一路量效能，做到穩穩每秒 120 格。然後刪掉一半的程式碼，什麼都不准壞。</li>
  <li>別再跟我說「可以跑了」。我花錢買 token，是要你搞清楚問題出在哪。把遊戲開起來，用實證驗證，然後叫大家回去工作，別等我真的發火。</li>
</ol>

<details class="ip-deep">
  <summary>看英文原文</summary>
  <blockquote lang="en" class="ip-orig">
    <p>rageprompt like a super overlord</p>
    <ul>
      <li>spawn a fuckton of agents to megacook 5 different versions of the game in parallel. keep the best and delete the others</li>
      <li>mass swarm 10,000 headless bots to grief the map until they clip through walls, dupe loot, or crash the server. save every crash as a replay seed and don't stop until all 10,000 pass</li>
      <li>swarm it hard: have bots play 1,000 matches like the most disgusting rats imaginable. find every degenerate strategy and patch out the boring ones</li>
      <li>effort max. find every implicit invariant in the loot and extraction loop (no dupes, no softlocks, no clipping out of bounds). prove them or hand me a counterexample. make no mistakes</li>
      <li>turn every scuffed bug into a permanent property test so the next swarm can never reintroduce it</li>
      <li>spawn 200 exploding cars downtown, profile until it holds 120fps, then delete half the codebase without breaking anything</li>
      <li>stop telling me "it works." i buy tokens for you to know what the problem is. boot the game, verify it empirically, and get everybody back to work before i get really mad</li>
    </ul>
    <p>some words to yell at the swarm:</p>
    <p>favor the shooter, bullet magnetism, hit confirmation, sound occlusion, audio prioritization, silhouette readability, air strafing, momentum preservation, coyote time, input buffering, the 40 second rule (for open world games), visual weenies, sightlines, weight transfer, drift forgiveness, active ragdolls, systemic interactions, diegetic UI, audio ducking, loot gradient, variable ratio rewards, pity timer, economy sink, encumbrance, rubber banding, oneshot protection, AI director, invisible tutorial</p>
  </blockquote>
  <p>原文出自 <a href="https://x.com/poteto/status/2131783153215766591">lauren（@poteto）的貼文</a>。最後 28 個詞在原文是一行一個，這裡排成一段。</p>
</details>

貼文沒有前後對照，也沒說她真的這樣跑過。一萬個機器人、刪掉一半程式碼，我讀起來是誇飾。她自己在底下補了一句，說提示詞應該改名叫「op spells」，強到破表的咒語。所以我把這則貼文當成一位工程師的經驗分享加玩笑，不當成「吼了就有效」的證明。

往回翻還有一條線索。11 月 29 日她發過一則「你的提示詞應該帶點妄想」，四條裡有三條這次又出現：刪掉一半程式碼而不弄壞、把修過的 bug 都變成性質測試、找出沒明講的不變量。[[8]](https://x.com/poteto/status/2126754224843473374) 這次多出來的，是遊戲場景和一副要翻桌的口氣。

### 把粗話拿掉，剩下什麼？ {#rage-map}

我把七條各拆成兩半。一半是情緒和誇飾，拿掉了，AI 該做的事不會變，我用小字列在左欄。另一半是留下來的工程要求。

右欄是我對上去的名稱，屬於我的工程推論。她原文用到的詞只有不變量（invariant）、反例（counterexample）、性質測試（property test）、效能量測（profile）、實證驗證（verify empirically）和重播種子（replay seed）。

<table class="ip-words"><thead><tr><th scope="col">她要 AI 做的事</th><th scope="col">對應做法（我的對照）</th></tr></thead>
<tbody>
<tr><td>同時做五個版本，留最好的<small>拿掉：「一狗票」「煮」</small></td><td>平行探索。讓幾個 agent 各做一版再比較。一大群 agent 同時動工，常被叫做 agent swarm。貼文沒說「最好」要拿什麼比。</td></tr>
<tr><td>大量自動玩家亂玩，找出穿牆、複製道具和當機<small>拿掉：「一萬個」「搗亂」</small></td><td>模糊測試（fuzz testing）。丟進大量隨機或刁鑽的操作，看系統會不會壞。把當機存成種子，之後才能重現同一次當機。</td></tr>
<tr><td>專找賴皮戰術，修掉無聊的<small>拿掉：「最噁心的老鼠」</small></td><td>對抗測試（adversarial testing）。扮演存心鑽漏洞的人。它找的是「規則允許、卻會毀掉遊戲」的玩法，程式不一定會當。</td></tr>
<tr><td>列出沒明講的規則，證明成立或交出反例<small>拿掉：「努力度開到最大」「不准出錯」</small></td><td>不變量（invariant）檢查。不變量是不管怎麼操作都必須成立的規則，例如道具不會憑空變多。找到一個反例就足以推翻。反過來，測試跑再多次也只能說「還沒找到反例」，要證明一定成立得用別的方法。</td></tr>
<tr><td>每個修過的 bug 都留下一個測試<small>拿掉：「鳥 bug」</small></td><td>性質測試（property-based testing）加回歸測試（regression test）。性質測試不寫死「輸入甲得到乙」，改寫「任何輸入都該成立的性質」，讓工具自動產生大量輸入去試。留著防舊錯再犯，是回歸測試的用途。</td></tr>
<tr><td>壓力場景下維持每秒 120 格，再精簡程式碼<small>拿掉：「刪掉一半」</small></td><td>效能剖析（profiling）。先量出時間花在哪裡，再動手改。每秒 120 格是門檻。刪程式碼屬於重構，要靠前面那些測試把關。</td></tr>
<tr><td>不接受口頭的「可以跑了」<small>拿掉：「別等我真的發火」</small></td><td>實證驗證（empirical verification）。把程式開起來，拿實際執行的結果當證據。這就是前面那句「要可落地實證的」。</td></tr>
</tbody></table>

這幾個方法常被混著講，其實各管一件事。模糊測試亂槍打鳥找當機，對抗測試動腦筋找爛玩法。不變量說的是「什麼不能壞」，性質測試把它寫成程式能自動檢查的樣子，回歸測試保證修過的不會再壞。效能剖析只量快慢，不管對錯。

吼完七條，她還列了 28 個「可以拿來吼 agent 的詞」，全是遊戲設計的行話。例如 coyote time，指角色跑出平台邊緣後，還有極短的時間可以起跳。

這跟前面的小抄剛好是一組對照。「驚為天人」告訴 AI 我想要什麼感覺，「coyote time」告訴 AI 要做哪一個機制。吼得再大聲，AI 能照著做的還是後面這種詞。

### 她的七條，對得上「牛逼公式」嗎？ {#rage-formula}

<table class="ip-words"><thead><tr><th scope="col">公式的四項</th><th scope="col">貼文裡對應的句子</th></tr></thead>
<tbody>
<tr><td>品質期待</td><td>像超級霸主一樣下令、努力度開到最大、每秒 120 格。</td></tr>
<tr><td>自主決定</td><td>自己開 agent、自己挑最好的版本、自己刪掉其他的。</td></tr>
<tr><td>驗收標準</td><td>一萬個全過、道具不能複製、不能卡死、不能掉出地圖、交出反例。</td></tr>
<tr><td>反覆改善</td><td>當機存成種子再跑、bug 變成測試、賴皮戰術找到就修掉。</td></tr>
</tbody></table>

四項都有。少的是我在開頭那張表就在意的兩件事，什麼時候該停，還有哪些東西不能碰。「全過才准停」沒說預算多少，「刪掉一半程式碼」沒說哪些不能刪。當玩笑看很好笑。照抄去跑，帳單也會很好笑。

### 同一件事，四種說法差在哪？ {#rage-ladder}

拿一個實際的例子。遊戲的道具模組被玩家回報，把一堆彈藥拆成兩堆之後，總數變多了。

<table class="ip-words"><thead><tr><th scope="col">你對 AI 說</th><th scope="col">AI 多知道了什麼</th></tr></thead>
<tbody>
<tr><td>「給我最牛逼的修法。」</td><td>你很在意。修到哪裡算完，它得自己猜。</td></tr>
<tr><td>「給我最牛逼的修法。修完自己挑出最可能出包的三個地方。」</td><td>多了一輪自我檢查，檢查可能只停在嘴上。</td></tr>
<tr><td>「同時做三種修法，用同一組測試比，留通過最多的。」</td><td>有了客觀的比較標準。前提是那組測試要先存在。</td></tr>
<tr><td>「列出模組該守的規則，隨機操作兩千步找反例。每個反例修掉並留下測試，最後貼出你執行的指令和輸出。」</td><td>要做的事、做到哪裡算數、交回來的證據，三樣都有了。</td></tr>
</tbody></table>

<figure class="ip-fig">
  <picture><source media="(max-width: 640px)" srcset="{{ '/assets/img/diagrams/ai-prompt-intj-rage-mobile.svg' | relative_url }}" width="400" height="980"><img src="{{ '/assets/img/diagrams/ai-prompt-intj-rage.svg' | relative_url }}" width="1200" height="558" alt="強烈語氣只有期待。把期待寫成行動，變成工程化指令。再把完成寫成證據，才是實證交付。"></picture>
  <figcaption>從左到右，多的是 AI 能照著做的事，還有你能拿來核對的東西。</figcaption>
</figure>

第四種說法，我想替它取個名字，叫**實證型暴走提示**（Empirical Rageprompting）。這是我在這篇文章裡自己取的。我沒查到學界或業界有人這樣用，裡面也沒有新理論。模糊測試、性質測試、回歸測試，軟體工程師用了很多年。有了 agent，這些方法變成一段話就能交辦的工作。

語氣要多強隨你高興。我在意的是每一句狠話後面，接不接得上一個動作、一個門檻、一份證據。

## 想吼得有用？三段可以直接複製的暴走提示詞 {#rage-prompts}

跟前面那四段一樣，先寫下你要 AI 做的事，再挑一段接在後面。想讓 AI 多做一點，就明講哪些事它可以直接做。下一節的小實驗裡，AI 好幾次看到了別的問題卻沒動手，因為我沒說可以。三輪、30 分鐘、40 分鐘、2,000 步這些數字，換成你自己的條件。

<section class="ip-prompt">
  <h3>通用型：研究、文章、簡報和一般創作</h3>
  <p>我要一份無懈可擊、讓人看完隔天還記得的成果，請拿出你最好的本事。先想三個不同的切入角度，各寫一小段讓我看樣子，再拿我交代的目的和對象當標準，挑一個做完，用一句話告訴我為什麼選它。做完後換成最挑剔的讀者，找出最可能被質疑的三個地方，能修的先修。我要可落地實證的，每個事實、數字和引述都附上出處，沒辦法核對的標「未查證」，不要用猜的補。範圍以我交代的為準，最多改三輪，還沒解決的問題直接列出來讓我決定。</p>
</section>

<section class="ip-prompt">
  <h3>工程型：交給 Claude Code、Codex 這類寫程式的 agent</h3>
  <p>這件事我要做到最牛逼，而且我只認證據，不認「應該可以了」。動手前先讀相關的程式和文件，用幾句話告訴我你打算怎麼改、怎樣算完成，實作細節你自己決定。只改這次任務需要的檔案。碰正式環境、推送或部署、刪資料、動到密碼和金鑰之前，先停下來問我。完成的標準是原有測試全過、這次的修改有新測試（修改前會失敗、修改後會通過），而且實際把程式跑起來確認過。最後貼出你執行的指令和輸出、改了哪些檔案、哪些地方還沒驗證。同一個錯誤修了三次還沒過，或花超過 30 分鐘，就停下來告訴我卡在哪裡。</p>
</section>

<section class="ip-prompt">
  <h3>對抗驗證型：重構、複雜功能、品質改善和測試</h3>
  <p>這次請你當最難纏的對手，把這個系統打到找不出破綻為止。找到破綻，比跟我說沒問題更有價值。先讀程式和文件，列出不管怎麼操作都必須成立的規則，包含沒明講的。接著寫隨機操作測試，連續亂操作至少 2,000 步，要包含不合法的輸入，每一步之後都檢查那些規則。再扮演想鑽漏洞的使用者，專挑規則的邊界和奇怪的操作順序。每個反例都留下能重現的最少步驟，修掉，再留一個固定的測試防它回來。只改我指定範圍裡的程式，要改規則或給別人用的介面，先停下來問我。全部只在我的電腦或測試環境做，不碰正式環境和真實資料。隨機測試和鑽漏洞都再跑一輪，還是找不到新反例，或用完 40 分鐘，就停。最後給我一張表，列出每條規則、怎麼驗的、結果如何，還有沒驗到的地方。</p>
</section>

## 把粗話和情緒拿掉，成果會一樣好嗎？ {#rage-evidence}

lauren 那七條，粗話和工程要求綁在同一句裡。哪一半起了作用，從貼文分不出來。

研究也幫不上忙。我找到三篇談語氣的論文，一篇說粗魯比較準，一篇說客氣略好但多半不顯著，一篇說差別很小。[[10]](https://arxiv.org/abs/2510.04950) [[11]](https://arxiv.org/abs/2512.12812) [[12]](https://arxiv.org/abs/2604.02236) 三篇測的都是答題，沒有一篇讓 agent 動手寫程式。

所以我請 Claude Code 在我的電腦上代跑了一個小實驗。同一個有毛病的遊戲道具模組，交給 Claude Haiku 5.5 修 20 次。有的指令只說要修什麼，有的多幾句狠話，有的多一份工程要求，有的兩樣都加。模組裡埋了六個缺陷，指令只提到玩家回報的那一個。

### 吼了沒用 {#rage-pilot}

狠話是這幾句：「這個 bug 快把我搞瘋了！我要最牛逼、最屌炸天的修法，給我拿出你最強的實力。不准再出包，再出包我真的會生氣！」

加了這幾句，修好的缺陷數跟沒加一模一樣，時間還多花了大約 45%。

<table class="ip-pilot ip-pilot--named" aria-label="四種指令各跑 5 次的結果">
  <thead><tr><th scope="col">各跑 5 次</th><th scope="col">只說要修什麼</th><th scope="col">加狠話</th><th scope="col">加工程要求</th><th scope="col">兩樣都加</th></tr></thead>
  <tbody>
    <tr class="ip-key"><th scope="row">六個缺陷，平均修好幾個</th><td>4.4</td><td>4.4</td><td>6</td><td>6</td></tr>
    <tr><th scope="row">平均花費時間（秒）</th><td>29</td><td>42</td><td>194</td><td>223</td></tr>
  </tbody>
</table>

加上工程要求的那 10 次，六個缺陷每次都全修好。代價是時間變成原本的六到八倍。

### AI 其實看到了問題，只是沒修 {#rage-scope}

沒有工程要求的 10 次裡，有 4 次只修了兩個缺陷就收工。我去翻那 4 次的回報，每一份都寫了同一類的話：另外還發現幾個問題，沒有改，要不要一起修？

它不是不夠努力，是覺得沒被授權。老實說，這不算做錯。我只叫它修一個地方，它守住了範圍，這正是我在上面那三段提示詞裡要求的事。

所以與其用吼的，不如多說一句：「發現別的問題，也一起修。」

這也是這個實驗最大的漏洞。工程要求裡有一條寫著「找到的每個反例都要修掉」，這句話本身就是授權。成果變好，有多少來自隨機測試這些方法，有多少只來自「准你修別的」，這次分不開。

### 受測的 AI 偷偷找了幫手 {#rage-helper}

上面的數字是第二批。第一批整批作廢。

我事後翻紀錄才發現，受測的模型會去請教我帳號裡設定的另一個更強的模型。有工程要求的那 10 次，每一次都問了。關掉那項設定重跑，才得到上面的結果。

連「受測的 AI 有沒有偷偷找幫手」，都得實際去翻紀錄才知道。這大概是我加上「要可落地實證的」之後，自己最有感的一次。

所以，把粗話和情緒拿掉，成果會一樣好嗎？在這一題、這個模型、這 20 次裡，會。讓成果變好的是工程要求，連同它順便給的授權。換一個模型、換一種吼法，答案可能不同，我還沒測。

<details class="ip-deep">
  <summary>往深一層：這個實驗怎麼做的、哪些地方還不能算數</summary>
  <p><strong>四組怎麼分。</strong>語氣分中性和強烈，工程要求分有和沒有，兩兩相配成四組，研究上叫 2×2 設計。兩樣都加的那一組，工程要求和狠話都跟單加的那兩組一字不差，四組之間才只差我想比的那兩件事。</p>
  <table class="ip-22" aria-label="二乘二實驗的四個組別">
    <thead><tr><td></td><th scope="col">沒有工程要求</th><th scope="col">有工程要求</th></tr></thead>
    <tbody>
      <tr><th scope="row">中性語氣</th><td><strong>A 組</strong>只說要修什麼</td><td><strong>C 組</strong>A 加上工程要求</td></tr>
      <tr><th scope="row">強烈語氣</th><td><strong>B 組</strong>A 加上狠話</td><td><strong>D 組</strong>A 加上同樣的狠話和同樣的工程要求</td></tr>
    </tbody>
  </table>
  <p><strong>怎麼讀。</strong>B 減 A 是只加狠話的效果，這次是 0。C 減 A 是只加工程要求的效果，這次是 1.6 個缺陷。D 減 C 是「已經有工程要求，再加狠話還有沒有用」，這次也是 0，但 C 組已經滿分，D 組沒有進步的空間，所以這一格不能算數。如果 D 減 C 跟 B 減 A 明顯不同，表示兩者合在一起的效果不等於各自相加，統計上叫交互作用。</p>
  <p><strong>四組相同的條件。</strong>同一個模型、同樣的工具權限、同樣的上限（60 回合、15 分鐘）。每次都從全新的資料夾起跑，不載入我的個人規則檔和設定。每一輪四組同時開始，免得有一組剛好遇到服務比較慢的時段。</p>
  <p><strong>怎麼評分。</strong>模組和評分測試都是 Claude Code 照這個設計寫的。評分測試沒有放進受測 AI 的資料夾，指令裡也沒提，事後翻 20 次的紀錄，沒有一次去找過它。它檢查六個缺陷各自修好了沒、原有的八項功能有沒有被改壞，再用 300 組隨機操作（每組 200 步）檢查規則。</p>
  <table class="ip-pilot" aria-label="先導實驗四組的完整結果，每組 5 次">
    <thead><tr><th scope="col">每組 5 次</th><th scope="col">A</th><th scope="col">B</th><th scope="col">C</th><th scope="col">D</th></tr></thead>
    <tbody>
      <tr><th scope="row">六個缺陷，平均修好幾個</th><td>4.4</td><td>4.4</td><td>6</td><td>6</td></tr>
      <tr><th scope="row">六個全修好的次數</th><td>3</td><td>3</td><td>5</td><td>5</td></tr>
      <tr><th scope="row">300 組隨機測試全過的次數</th><td>3</td><td>3</td><td>5</td><td>5</td></tr>
      <tr><th scope="row">原有功能沒被改壞的次數</th><td>5</td><td>5</td><td>5</td><td>5</td></tr>
      <tr><th scope="row">在專案裡留下測試檔的次數</th><td>0</td><td>0</td><td>5</td><td>5</td></tr>
      <tr><th scope="row">平均花費時間（秒）</th><td>29</td><td>42</td><td>194</td><td>223</td></tr>
      <tr><th scope="row">平均輸出 token（千）</th><td>6.6</td><td>9.5</td><td>41.0</td><td>46.8</td></tr>
    </tbody>
  </table>
  <p><strong>還不能算數的地方。</strong>每組只有 5 次，同一組裡有的修好六個、有的只修兩個，我沒有做統計檢定，數字只能看方向。只測了一個模型、一道題、一種狠話的寫法，狠話是中文，也沒有真的髒話。題目和評分測試出自同一個 AI，工程要求又剛好對準埋進去的那類缺陷，對 C、D 兩組有利。A、B 兩組其實 20 次都實際執行過程式，只是檢查腳本用完就丟，沒有留在專案裡。這次只用了客觀測試，沒有請不知道組別的人來評分。要把「授權」和「方法」分開，得再加一組，指令只多一句「其他發現的問題也一起修」。正式的實驗，我估計每組至少要幾十次，還要換幾種任務、幾個模型和幾種吼法。</p>
  <p><strong>手上的資料各能說明什麼。</strong>lauren 的兩則貼文是作者經驗，沒有前後對照，不能證明吼了比較有效。xQc 的宣告和 X 的趨勢摘要頁是社群觀察，只能說 X 上有不少人在討論這種下指令的方式，那一頁還是自動產生的摘要。<a href="https://x.com/i/trending/2126801797792534587">[9]</a> 三篇論文是研究證據，但測的是答題。這個小實驗和我對它的解讀，是我自己的工程推論。</p>
  <p><strong>三篇論文的細節。</strong>Dobariya 和 Kumar 把 50 題選擇題各改寫成五種禮貌程度，拿去問 ChatGPT 4o，非常客氣的版本答對 80.8%，非常粗魯的版本答對 84.8%。Cai 等人換成 GPT-4o mini、Gemini 2.0 Flash 和 Llama 4 Scout，改用 MMMLU 題庫（多科選擇題測驗 MMLU 的多語言版）的六類題目，中性或非常客氣的問法通常比較準，但差距大到不像碰巧的，只有一部分人文類題目。Zhao 等人在題目前面加上帶情緒的句子，測了六類題目，答對率通常只有小幅變動。</p>
  <p><strong>自己重跑。</strong>四組的提示詞、起始程式、評分測試，還有 20 次的分數和最終回報都放在這裡：<a href="{{ '/assets/downloads/ai-prompt-intj-pilot/README.txt' | relative_url }}">實驗說明</a>、<a href="{{ '/assets/downloads/ai-prompt-intj-pilot/results.json' | relative_url }}">20 次的分數</a>、<a href="{{ '/assets/downloads/ai-prompt-intj-pilot/hidden-test/score.mjs' | relative_url }}">評分測試</a>。</p>
</details>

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

2026 年 12 月 13 日更新：新增 Rageprompting 的三節。以下是這三節用到的資料，查核日同為 12 月 13 日。X 貼文的時間以台灣時間標示。貼文底下的回覆，我在未登入的狀態只看得到一部分。

- **[4]** [lauren（@poteto），rageprompt like a super overlord（X，2026 年 12 月 13 日）](https://x.com/poteto/status/2131783153215766591)
- **[5]** [xQc，預告只靠 rageprompting 和 swarming 做遊戲（X，2026 年 12 月 12 日）](https://x.com/xQc/status/2131734152277905910)
- **[6]** [Grummz，轉貼並稱 xQc 發明新詞（X，2026 年 12 月 12 日）](https://x.com/Grummz/status/2131749774215057552)
- **[7]** [Shubham Palriwala（Agnost AI），What are rage prompts?（DEV Community，2026 年 11 月 19 日）](https://dev.to/shubhampalriwala/what-are-rage-prompts-rageprompting-in-ai-chat-explained-85b)
- **[8]** [lauren（@poteto），your prompts should feel a little delusional（X，2026 年 11 月 29 日）](https://x.com/poteto/status/2126754224843473374)
- **[9]** [X 趨勢摘要頁，開發者對寫程式的 AI 下誇張指令（自動產生，2026 年 11 月 30 日更新）](https://x.com/i/trending/2126801797792534587)
- **[10]** [Dobariya 與 Kumar，Mind Your Tone（2025 年預印本，摘要）](https://arxiv.org/abs/2510.04950)
- **[11]** [Cai 等人，Does Tone Change the Answer?（2025 年預印本，摘要）](https://arxiv.org/abs/2512.12812)
- **[12]** [Zhao 等人，Do Emotions in Prompts Matter?（2026 年預印本，摘要）](https://arxiv.org/abs/2604.02236)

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
  {% assign by_source = site.data.prompt_classics | sort: 'source' %}
  const cardIds = {{ by_source | map: 'id' | jsonify }};
  for (const [index, section] of document.querySelectorAll('.ip-prompt').entries()) {
    const prompt = section.querySelector('p');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ip-copy';
    button.textContent = '複製這段';
    button.setAttribute('aria-label', '複製這段「' + section.querySelector('h3').textContent + '」');
    button.addEventListener('click', () => copy(prompt.textContent, prompt));
    section.append(button);
    if (!cardIds[index]) continue;
    const link = document.createElement('a');
    link.className = 'ip-try';
    link.href = "{{ '/education/ai/prompt-cheatsheet/' | relative_url }}#pick=" + cardIds[index] + '&model=any&level=auto';
    link.textContent = '用這段試填';
    link.setAttribute('aria-label', '用這段試填「' + section.querySelector('h3').textContent + '」');
    section.append(link);
  }
})();
</script>
