---
title: "叫你的 AI 幫你買一隻貓：第一次讓它付錢，一步一步來"
seo_title: "怎麼讓 ChatGPT 用 USDC 付錢？接上 Coinbase 錢包，買一張貓咪照片"
date: 2026-12-26
published: true
categories: [technical]
tags: [web3, ai-agent, agentic-payment, agentic-commerce, x402, stablecoin, usdc]
layout: article
cover_image: /assets/img/linkedin/gmf-live-x402-store.jpg
cover_alt: "夜市攤位前，小機器人各拿一張發光的付款單排隊。第一隻站上紅色塑膠椅，史旺姬笑著在它的單子上蓋章，旁邊有一隻抱著買到的東西離開。"
hero_image: true
cta_context: web3
use_glightbox: true
extra_head: |
  <link rel="stylesheet" href="/assets/css/article-fx.css?v=20261224">
  <link rel="stylesheet" href="/assets/css/gmf-live-store.css?v=20261228">
  <script src="/assets/js/article-fx.js?v=20261224" defer></script>
related_posts:
  - x402-agent-commerce-field-guide
  - gmf-studio
  - ai-agent-wallet-permission-boundaries
description: "把 Coinbase 錢包接上 ChatGPT，放 5 美元零用錢，叫它替你買一張貓咪照片。每一步附截圖，背後的技術用動畫圖拆開講。"
keywords: ChatGPT 付款, AI 付款, AI 代理, Agentic Payment, x402, USDC, 穩定幣, Base, Coinbase Wallet, MCP, 智慧體錢包, EIP-3009, 結算服務, 照片授權, GMF, 史旺基
---

這是 Pinky 和 KiKi，我們家以前養的貓。照片是我拍的，以前印成明信片賣過。

<div class="gl-shots">
  <figure><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/pinky.jpg' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/pinky.jpg' | relative_url }}" width="1024" height="1024" loading="lazy" alt="白貓 Pinky 戴著彩色條紋帽和圍巾，抬頭往上看"></a><figcaption><b>Pinky</b>：帽子圍巾一整套</figcaption></figure>
  <figure><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/kiki.jpg' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/kiki.jpg' | relative_url }}" width="1024" height="1024" loading="lazy" alt="黑貓 KiKi 穿著有大耳朵的毛絨玩偶裝，瞇著眼看鏡頭"></a><figcaption><b>KiKi</b>：看得出來不太想穿</figcaption></figure>
</div>

現在放在我開的 [GMF 商店](https://gmf-studio-live.swanky-hsiao.workers.dev/)，一張賣 1 USDC，大約 1 美元。買的人可以拿去做簡報、放網站、印在商品上，不用標我的名字。

付錢的不是你，是你的 AI。你給它一點零用錢，說一句「幫我買 Pinky」，它自己去店裡問價、付款，再把照片拿回來給你。

你可能沒做過這件事。前半用 ChatGPT 示範，不用寫程式，跟著截圖做。最花工夫的是第二關：手上只有台幣的人，要先去交易所買幣。

只想看它怎麼運作，可以直接跳到後半。那裡用動畫圖把背後的技術拆開講，還有一顆按鈕，按下去會[真的去店裡問一次價](#ask)，不用錢包，也不花錢。

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>給它零用錢，不要給它你的錢包。</strong>另外開一個 AI 專用的錢包，只放 5 美元。</li>
    <li><strong>設好每日上限，它就不用每筆都問你。</strong>這是方便的地方，也是你要守住的地方。</li>
    <li><strong>三關走完：</strong>接上錢包、放零用錢、叫它買。我照著做，買到 Pinky，付了 1 美元。</li>
    <li><strong>沒收到結果，先別叫它再買一次。</strong>先查原本那一筆。</li>
    <li><strong>背後就三張單子。</strong>AI 寫工單給錢包，店家開報價單，錢包簽付款單。後半用動畫圖拆開講。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">先看懂</span><ol class="article-toc-items">
      <li><a href="#what">一美元買到什麼</a></li>
      <li><a href="#how">AI 怎麼付錢：像給小孩零用錢</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">跟著做</span><ol class="article-toc-items">
      <li><a href="#connect">第一關：把錢包接上 ChatGPT</a></li>
      <li><a href="#fund">第二關：放 5 美元零用錢</a></li>
      <li><a href="#buy">第三關：叫它買</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">卡住的時候</span><ol class="article-toc-items">
      <li><a href="#stuck">照症狀找解法</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">看懂背後的技術</span><ol class="article-toc-items">
      <li><a href="#plugs">背後就三張單子，靠兩套約定傳</a></li>
      <li><a href="#x402">報價單：店家先回一個 402</a></li>
      <li><a href="#slip">付款單：簽好以後，誰都改不了</a></li>
      <li><a href="#limits">真正擋住意外的，是錢包裡的餘額</a></li>
      <li><a href="#twice">沒收到回覆，先問，不要重買</a></li>
      <li><a href="#bridge">五美元到了 Base，錢卻沒有過橋</a></li>
      <li><a href="#seller">開店的人看這裡：報價單要過得了錢包的檢查</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">動手與出處</span><ol class="article-toc-items">
      <li><a href="#try">換你試</a></li>
      <li><a href="#sources">我試到哪裡，參考資料</a></li>
    </ol></li>
  </ol>
</nav>

## 一美元買到什麼 {#what}

兩張照片在我的 Flickr 上本來就看得到，非商業使用也免費，只要標我的名字。付 1 美元，多拿到三樣：

- **原檔。** Pinky 是 2336×2336，KiKi 是 3744×3744。Flickr 公開頁最大只有 1024×1024。
- **商用授權書。** 可以商用、可以修改、不用標名字。上面寫著付款的錢包、日期和交易編號。
- **一次經驗。** 你會知道 AI 自己付錢是怎麼回事，成本是一美元。

有兩件事不行：授權不是獨家，別人也買得到。照片檔也不能單獨拿去轉賣。

## AI 怎麼付錢：像給小孩零用錢 {#how}

你不會把提款卡交給小孩去買飲料。你會給他一百元，花完就沒了。

給 AI 也一樣，要準備三樣東西：

1. **一個它專用的錢包。** Coinbase 的介面叫「智慧體錢包」，跟你自己的錢包分開。
2. **一點零用錢。** 用的是 USDC，一種跟著美元走的數位貨幣，1 USDC 大約等於 1 美元。
3. **每日上限。** 上限以內，它付錢不會再問你。

第三點要想清楚。不問你，表示它買錯了你也攔不住，而且付出去的錢撤不回來。AI 上網時還可能讀到別人藏的指令，被騙去亂買。<sup><a href="#gl-ref-1" aria-label="來源 1">[1]</a></sup> 所以真正的安全線，是那個錢包裡有多少錢。放 5 美元，最多就少 5 美元。

準備好以後，你說一句話，後面就照這個順序跑：

{% include gmf-live-store/fig-map.html %}

## 第一關：把錢包接上 ChatGPT {#connect}

用電腦的瀏覽器做，手機不能設定。這一關不花錢。

先確認你的方案能不能用。OpenAI 寫明完整支援的是 Business、Enterprise 和 Edu<sup><a href="#gl-ref-2" aria-label="來源 2">[2]</a></sup>。不確定的話，看第 1 步的選單裡有沒有「新增自訂 MCP 伺服器」，沒有就別再往下做。Coinbase 說 Claude 也接得上這個錢包<sup><a href="#gl-ref-3" aria-label="來源 3">[3]</a></sup>，我沒試過。

**1. 打開外掛頁。** 登入 ChatGPT，打開 [chatgpt.com/plugins](https://chatgpt.com/plugins)。按右上角「新增」，選「新增自訂 MCP 伺服器」。MCP 是讓 AI 接上外部工具的一套標準。

<figure class="gl-shot"><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/plugin-add.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/plugin-add.png' | relative_url }}" width="1555" height="385" loading="lazy" alt="ChatGPT 外掛程式頁，右上角新增選單打開，第三項是新增自訂 MCP 伺服器"></a><figcaption><b>第 1 步</b>：選單最下面那一項</figcaption></figure>

**2. 填表。** 照這樣填，其他不用動：

<table class="gl-table gl-fields">
  <thead><tr><th scope="col">欄位</th><th scope="col">填什麼</th></tr></thead>
  <tbody>
    <tr><th scope="row">名稱</th><td data-th="填什麼"><code>Coinbase Wallet</code></td></tr>
    <tr><th scope="row">說明</th><td data-th="填什麼">可以空白</td></tr>
    <tr><th scope="row">連線</th><td data-th="填什麼">選「伺服器 URL」，填 <code>https://wallet-mcp.coinbase.com</code></td></tr>
    <tr><th scope="row">身分驗證</th><td data-th="填什麼">OAuth</td></tr>
  </tbody>
</table>

看完風險說明，勾「我已瞭解並希望繼續」，按「建立為外掛程式」。畫面再出現安裝，就按安裝。

<figure class="gl-shot gl-form"><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/plugin-form.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/plugin-form.png' | relative_url }}" width="1146" height="1410" loading="lazy" alt="新增自訂 MCP 伺服器的表單，有名稱、說明、連線、身分驗證四個欄位，下面是風險說明和建立為外掛程式按鈕"></a><figcaption><b>第 2 步</b>：這是還沒填的樣子。沒勾同意，按鈕按不下去</figcaption></figure>

這個警告是認真的。接上的工具能動到你的東西，所以網址要一字不差，只接你信得過的。

**3. 登入錢包，按允許。** 畫面會跳到 Coinbase。沒有帳號就在這裡註冊，我在台灣接得上。先看網址是不是 coinbase.com，再按「允許」。

**4. 選「使用智慧體錢包」。** 第一次來，按鈕可能寫「建立智慧體錢包」，是同一個。這一步決定它要不要每筆都問你。想每筆自己按，就選下面那個「繼續批准每一筆交易」。

<div class="gl-shots gl-tall">
  <figure><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/allow.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/allow.png' | relative_url }}" width="865" height="1408" loading="lazy" alt="Coinbase 的授權畫面，列出 ChatGPT 可以檢視地址與餘額、建立新電子錢包、使用新錢包交易，下方是允許按鈕"></a><figcaption><b>第 3 步</b>：看清楚它能做什麼，再按允許</figcaption></figure>
  <figure><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/agent-wallet.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/agent-wallet.png' | relative_url }}" width="831" height="1387" loading="lazy" alt="畫面標題是讓 ChatGPT 自行處理交易，有使用智慧體錢包和繼續批准每一筆交易兩個按鈕"></a><figcaption><b>第 4 步</b>：上面的按鈕是自動付，下面的是每筆問你</figcaption></figure>
</div>

**5. 設每日上限。** 第一次要自己填一個數字，沒有預設值。我設一天 10 美元，剛好夠用。換幣、付款、轉帳都算在裡面<sup><a href="#gl-ref-3" aria-label="來源 3">[3]</a></sup>：等一下換 5 美元、買 1 美元，再把剩下的轉回來，加起來快 10 美元。

<figure class="gl-shot gl-narrow"><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/daily-limit.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/daily-limit.png' | relative_url }}" width="856" height="1396" loading="lazy" alt="確認畫面，列出智慧體錢包的地址和每日支出上限 10 美元"></a><figcaption><b>第 5 步</b>：每日支出上限 10 美元。這張是更新授權時截的，第一次設定的字會不一樣</figcaption></figure>

**6. 問一句，看有沒有接上。** 開一個新對話，輸入 `@`，選 Coinbase Wallet，貼上這段：

<div class="gl-copy">
  <div>
    <p>看一下我的錢包地址和 USDC 餘額，用中文告訴我。只要查詢，不要付款、不要轉帳，也不要簽名。</p>
  </div>
  <button type="button" hidden>複製這段</button>
</div>

<figure class="gl-shot"><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/balance.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/balance.png' | relative_url }}" width="1552" height="1449" loading="lazy" alt="ChatGPT 回覆 USDC 餘額是 0，並列出 Base 等網路用的錢包地址，中間以灰色遮住"></a><figcaption><b>第 6 步</b>：它回了地址和餘額，就是接上了。灰色是我遮的</figcaption></figure>

它想了 1 分 23 秒才回我。慢是正常的，別急著重按。

## 第二關：放 5 美元零用錢 {#fund}

店家只收 **Base** 上的 USDC。Base 是一條區塊鏈，你可以想成一條路。同一種幣能走很多條路，走錯了，店家收不到，錢也不一定找得回來。

看你的錢現在在哪裡，選一條：

<table class="gl-table">
  <thead><tr><th scope="col">你有</th><th scope="col">怎麼走</th></tr></thead>
  <tbody>
    <tr><th scope="row">Base 上的 USDC</th><td data-th="怎麼走">直接轉到 ChatGPT 給你的 <code>0x</code> 開頭地址，跳到第三關</td></tr>
    <tr><th scope="row">Solana 上的 USDC</th><td data-th="怎麼走">轉到它給你的 Solana 地址，再叫它換到 Base。我走的是這條</td></tr>
    <tr><th scope="row">只有台幣</th><td data-th="怎麼走">在交易所買 USDC，再買一點 SOL 付手續費，兩種都提到它給你的 Solana 地址，然後叫它換到 Base。這條我沒走過，門檻寫在下面</td></tr>
  </tbody>
</table>

**只有台幣的人，先算一下。** 以 MAX 為例，一次最少買 8 USDC 和 0.13 SOL，12 月 26 日合計約 530 元台幣。實際會用到的是 5 USDC 和 0.01 SOL，其他留在交易所。提領手續費另計，0.32 USDC 和 0.0011 SOL<sup><a href="#gl-ref-4" aria-label="來源 4">[4]</a></sup>。BitoPro 的 USDC 不能提到 Solana，也不能提到 Base<sup><a href="#gl-ref-5" aria-label="來源 5">[5]</a></sup>。

**1. 轉進去。** 我手上有 Phantom，是一個 Solana 錢包，就從那裡轉了 5 USDC。從交易所提領也一樣，網路選 Solana，貼同一個地址。地址用複製的，貼上後核對頭尾。第一次轉，先轉 1 USDC 試試。

<div class="gl-shots gl-tall">
  <figure><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/phantom-confirm.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/phantom-confirm.png' | relative_url }}" width="696" height="1113" loading="lazy" alt="Phantom 的確認畫面，送出 5 USDC，走 Solana 網路，黃色警告說這個地址沒有餘額"></a><figcaption>黃色警告是說這個地址是新的。核對地址沒錯，再送出</figcaption></figure>
  <figure><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/phantom-sent.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/phantom-sent.png' | relative_url }}" width="702" height="1213" loading="lazy" alt="Phantom 顯示 5 USDC 已成功送出"></a><figcaption>我第一次送出失敗，再試一次才成功</figcaption></figure>
</div>

**2. 問它收到沒。** 我只打了一句「我剛才從solana轉錢進去了，幫我確認」，15 秒就有答案。區塊鏈的帳本是公開的，錢到了沒有，誰都查得到。

<figure class="gl-shot"><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/solana-received.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/solana-received.png' | relative_url }}" width="1384" height="1095" loading="lazy" alt="ChatGPT 確認 Solana 上收到 5 USDC，並列出網路、幣種和交易時間"></a><figcaption>它自己去鏈上查，還提醒我 SOL 是 0</figcaption></figure>

**3. 換到 Base。** 貼上這句，它會真的換：

<div class="gl-copy">
  <div>
    <p>幫我把這 5 USDC 換到 Base，換好告訴我餘額</p>
  </div>
  <button type="button" hidden>複製這段</button>
</div>

我第一次換沒成功。在 Solana 上做事要付一點 SOL 當手續費，它的錢包裡一點都沒有。我轉了 0.01 SOL 進去，跟它說「再試一次」，就換好了。手續費實際用掉大約 0.001 SOL。

<figure class="gl-shot"><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/swap-need-sol.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/swap-need-sol.png' | relative_url }}" width="972" height="936" loading="lazy" alt="ChatGPT 回覆模擬失敗，沒有送出交易也沒有扣款，最可能的原因是沒有 SOL"></a><figcaption>第一次：它先模擬，發現不行就停下來，沒有扣款。「最低 4.78」是保守的估計，後來實際收到 4.93</figcaption></figure>

<figure class="gl-shot"><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/swap-done.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/swap-done.png' | relative_url }}" width="972" height="732" loading="lazy" alt="ChatGPT 回覆跨鏈成功，Base 錢包餘額 4.933139 USDC"></a><figcaption>補了 SOL 再試：5 USDC 變成 4.93</figcaption></figure>

換這一次少了大約 0.07 USDC。[Solscan 上也看得到](https://solscan.io/tx/3tUK5EdvecpTRHhW9BzF6TaiR7v19qBExXumPzprf29RXtQJnXDmvSDKJGzmiyzmeiNC5Bx1bKo5jQfvfVjo3AZQ)。

**最容易轉錯的地方：你有兩個錢包。** Coinbase 設定頁裡的「接收加密貨幣」，給的是你自己的主錢包。AI 花的是智慧體錢包。照 ChatGPT 回你的地址轉，就不會錯。

<div class="gl-shots gl-tall">
  <figure><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/settings.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/settings.png' | relative_url }}" width="877" height="1434" loading="lazy" alt="Coinbase 錢包設定頁，有買入加密貨幣、接收加密貨幣、智慧體錢包等選項"></a><figcaption>設定頁裡，「接收加密貨幣」和「智慧體錢包」是兩個不同的錢包</figcaption></figure>
  <figure><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/receive.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/receive.png' | relative_url }}" width="856" height="1410" loading="lazy" alt="接收資產畫面，QR code 和地址已用灰色遮住"></a><figcaption>這是主錢包的收款畫面。零用錢不是轉到這裡</figcaption></figure>
</div>

## 第三關：叫它買 {#buy}

**1. 先問能不能付。** 這句不花錢：

<div class="gl-copy">
  <div>
    <p>檢查 Pinky 現在能不能用我的錢包付款，只檢查，不要付款：<a href="https://gmf-studio-live.swanky-hsiao.workers.dev/">https://gmf-studio-live.swanky-hsiao.workers.dev</a></p>
  </div>
  <button type="button" hidden>複製這段</button>
</div>

<figure class="gl-shot"><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/check-ok.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/check-ok.png' | relative_url }}" width="972" height="714" loading="lazy" alt="ChatGPT 檢查後回覆 Pinky 可以付款，價格 1 USDC，錢包餘額 4.933139 USDC"></a><figcaption>它找到商品、價錢和付款方式，沒有付款。payable 是「付得了」，true 就是可以。先前為什麼是 false，寫在<a href="#seller">給開店的人那一節</a></figcaption></figure>

**2. 叫它買。** 在同一個對話貼上這句。**它會真的付錢，不會再問你：**

<div class="gl-copy">
  <div>
    <p>幫我買 Pinky，最多付 1 USDC</p>
  </div>
  <button type="button" hidden>複製這段</button>
</div>

想要黑貓，把 Pinky 換成 KiKi。「最多付 1 USDC」留著，這是你給它的預算。

<figure class="gl-shot"><a class="glightbox" href="{{ '/assets/img/technical/gmf-live-x402-store/bought.png' | relative_url }}"><img src="{{ '/assets/img/technical/gmf-live-x402-store/bought.png' | relative_url }}" width="972" height="1173" loading="lazy" alt="ChatGPT 回覆購買成功，支付 1 USDC，列出照片與授權書兩個下載項目，付款狀態 Settled，交付狀態 Delivered"></a><figcaption>我買 Pinky 的時候多問了一句，它 13 秒就買好了</figcaption></figure>

**3. 馬上存下來。** 照片和授權書的連結 7 天後失效。拿到連結的人都能下載，所以別貼到公開的地方。分享整段對話也算，連結會跟著出去。

### 你拿到什麼當證明

我買的時候順口問它：這是 NFT 嗎？不是。你手上有兩樣東西：

- **授權書。** 寫著哪個錢包、哪一天、買了哪張照片，還有交易編號。
- **鏈上的付款紀錄。** 我這筆在這裡：[BaseScan 上的 1 USDC](https://basescan.org/tx/0xfed14707c74cf343e742858f3d3c27d592f739904c62e58b51c7d5cf366145b6)。打開看得到錢從 AI 的錢包出來，直接進到我的錢包，中間沒有經過別人的帳戶。

兩份的交易編號對得起來，就看得出是哪個錢包付了錢、買了哪張照片。

### 剩下的錢怎麼拿回來

<div class="gl-copy">
  <div>
    <p>把剩下的 USDC 走 Base 轉到這個地址：（貼上你自己的錢包地址）。先把地址和金額念給我聽，我說好你再轉。</p>
  </div>
  <button type="button" hidden>複製這段</button>
</div>

這裡我會要它先問。買 1 美元的照片，錯了損失有限。轉帳貼錯地址，錢就找不回來。

## 照症狀找解法 {#stuck}

<table class="gl-table">
  <thead><tr><th scope="col">你看到的</th><th scope="col">怎麼辦</th></tr></thead>
  <tbody>
    <tr><th scope="row">「新增」選單裡沒有「自訂 MCP 伺服器」</th><td data-th="怎麼辦">可能是方案不支援。OpenAI 寫明完整支援的是 Business、Enterprise 和 Edu<sup><a href="#gl-ref-2" aria-label="來源 2">[2]</a></sup></td></tr>
    <tr><th scope="row">ChatGPT 說沒有錢包工具</th><td data-th="怎麼辦">訊息開頭要用 <code>@</code> 選到 Coinbase Wallet。還是不行，就重新整理再試</td></tr>
    <tr><th scope="row">轉帳失敗</th><td data-th="怎麼辦">先看餘額有沒有少。沒少，再轉一次</td></tr>
    <tr><th scope="row">換到 Base 失敗</th><td data-th="怎麼辦">看它的錢包有沒有 SOL。我補 0.01 SOL 就過了</td></tr>
    <tr><th scope="row">錢轉了，它說餘額是 0</th><td data-th="怎麼辦">先看是不是轉到主錢包，或選錯網路</td></tr>
    <tr><th scope="row">說超過每日上限</th><td data-th="怎麼辦">換幣、付款、轉帳都算進去，看的是過去 24 小時。請它給你調整上限的連結，AI 自己調不了<sup><a href="#gl-ref-3" aria-label="來源 3">[3]</a></sup></td></tr>
    <tr><th scope="row">報價過期</th><td data-th="怎麼辦">報價 15 分鐘有效。過期不會扣款，請它重新問價</td></tr>
    <tr><th scope="row">付款被拒絕，寫 UNPAID</th><td data-th="怎麼辦">沒有扣款。先看 Base 上的 USDC 夠不夠。錢包剛開、還沒在 Base 上用過，也可能被拒收，先用它送出一筆小額交易再試</td></tr>
    <tr><th scope="row">等很久，沒有結果</th><td data-th="怎麼辦">先別叫它再買，問它「剛才那筆成功了嗎？」。付過了但照片沒來，照<a href="#twice">這一節</a>拿回來</td></tr>
  </tbody>
</table>

都試過還是不行，把畫面寄給我：{{ site.email | escape }}。別附上復原碼或密碼，任何人跟你要都不要給。

## 背後就三張單子，靠兩套約定傳 {#plugs}

第三關你只說了一句話，背後傳了三張單子：

<table class="gl-table gl-fields gl-lab gl-three">
  <thead><tr><th scope="col">單子</th><th scope="col">誰寫給誰</th><th scope="col">上面寫什麼</th><th scope="col">規格裡叫</th></tr></thead>
  <tbody>
    <tr><th scope="row">工單</th><td data-th="誰寫給誰">ChatGPT 給錢包</td><td data-th="上面寫什麼">去哪個網址、買什麼、最多付多少</td><td data-th="規格裡叫">MCP 的工具呼叫</td></tr>
    <tr><th scope="row">報價單</th><td data-th="誰寫給誰">店家給錢包</td><td data-th="上面寫什麼">多少錢、付到哪裡、多久內要付</td><td data-th="規格裡叫">x402 的 <code>PaymentRequired</code></td></tr>
    <tr><th scope="row">付款單</th><td data-th="誰寫給誰">錢包給店家</td><td data-th="上面寫什麼">付給誰、付多少，寫死在上面</td><td data-th="規格裡叫">x402 的 <code>PaymentPayload</code></td></tr>
  </tbody>
</table>

做 AI、錢包、店的是不同的人，沒有互相講好。單子傳得過去，靠兩套公開的約定。**MCP** 管工單，官方把它比喻成 AI 的 USB-C。<sup><a href="#gl-ref-6" aria-label="來源 6">[6]</a></sup> **x402** 管報價單和付款單。<sup><a href="#gl-ref-7" aria-label="來源 7">[7]</a></sup>

{% include gmf-live-store/fig-plugs.html %}

能動錢的鑰匙在誰手上？不在 ChatGPT。它只能寫工單，看上限和簽名都在 Coinbase 那邊。<sup><a href="#gl-ref-3" aria-label="來源 3">[3]</a></sup> 所以「最多付 1 USDC」那半句別省，工單上真的有這一格，叫 `maxPayment`。

會用 x402 收錢的不只我這家店。12 月 26 日，Coinbase 的目錄列了大約 5.6 萬個用 x402 收費的網址。<sup><a href="#gl-ref-8" aria-label="來源 8">[8]</a></sup> GMF 商店不在裡面，所以要你自己把網址貼給它。

## 報價單：店家先回一個 402 {#x402}

你打開網頁，網站其實先回一個數字。200 是沒問題，404 是找不到，402 是「請先付款」。

402 在 1997 年就寫進網頁的規格，後面只註明一句「保留給以後用」。<sup><a href="#gl-ref-9" aria-label="來源 9">[9]</a></sup> 2022 年的版本，那句話還在。<sup><a href="#gl-ref-10" aria-label="來源 10">[10]</a></sup> x402 拿這個一直空著的號碼來收錢，做法是敲兩次門。

{% include gmf-live-store/fig-knock.html %}

第一次敲門拿到的報價單，是給程式讀的。Pinky 這張的重點有六格：

{% include gmf-live-store/ask.html %}

<details class="gl-deep">
<summary>會用終端機的人：看店家的原始回應</summary>
<div class="gl-copy">
  <div>
    <p class="gl-json"><code>curl -i -X POST https://gmf-studio-live.swanky-hsiao.workers.dev/api/v1/buy -H 'content-type: application/json' -d '{"sku":"pinky"}'</code></p>
  </div>
  <button type="button" hidden>複製這段</button>
</div>
<p>第一行會有 402。底下很長的那串 <code>payment-required</code>，就是報價單，用 base64 編碼過。Windows 請用 Git Bash 或 PowerShell 7，內建的舊版 PowerShell 跑不動這一行。</p>
</details>

## 付款單：簽好以後，誰都改不了 {#slip}

錢包不會把錢交給店家，也不會交出密碼。它交出去的是一張簽了名的付款單，像支票，每一格都寫死。

{% include gmf-live-store/fig-slip.html %}

簽好以後，店家沒辦法多收，中間的人也換不掉收款地址。規格寫得很明白，結算服務不能改金額，也不能改收款人。<sup><a href="#gl-ref-11" aria-label="來源 11">[11]</a></sup>

它擋不了兩件事。一是找錯店，假店開的報價單照樣簽得過去。二是不交貨，單子上沒寫買什麼，收了錢不給東西，它管不了。所以店的網址要自己確認過，再貼給 AI。

結算服務在規格裡叫 facilitator，做的是跑腿。它把付款單送上 Base，手續費也由它付，那一筆大約 0.0014 美元。AI 的錢包只少了 1 USDC。

<details class="gl-deep">
<summary>想自己核對：帳本上寫了什麼</summary>
<table class="gl-table gl-fields">
  <thead><tr><th scope="col">要看的</th><th scope="col">我那筆的內容</th></tr></thead>
  <tbody>
    <tr><th scope="row">誰送上去的</th><td data-th="我那筆的內容"><code>0xb2bd…371b</code>，PayAI 公開的送出地址之一<sup><a href="#gl-ref-12" aria-label="來源 12">[12]</a></sup></td></tr>
    <tr><th scope="row">用了什麼功能</th><td data-th="我那筆的內容">USDC 合約的 <code>transferWithAuthorization</code>。這種「先簽名、別人代送」的付款方式，規格叫 EIP-3009<sup><a href="#gl-ref-13" aria-label="來源 13">[13]</a></sup>。它外面包了一層批次呼叫，所以交易的收件人顯示成 Multicall3</td></tr>
    <tr><th scope="row">票號用過沒有</th><td data-th="我那筆的內容">拿錢包地址和票號，去問 USDC 合約的 <code>authorizationState</code>。回 true，就是用過了</td></tr>
    <tr><th scope="row">手續費</th><td data-th="我那筆的內容">0.00000085 ETH。12 月 26 日一個 ETH 約 1,587 美元，換算是 0.0014 美元</td></tr>
    <tr><th scope="row">AI 的錢包是什麼</th><td data-th="我那筆的內容">一般錢包掛上<a href="https://github.com/base/eip-7702-proxy">智慧錢包的程式</a>。它在鏈上的程式碼開頭是 <code>0xef0100</code>，這是 EIP-7702 的記號<sup><a href="#gl-ref-14" aria-label="來源 14">[14]</a></sup></td></tr>
  </tbody>
</table>
</details>

## 真正擋住意外的，是錢包裡的餘額 {#limits}

AI 會看錯，也會被騙。守門的不能是 AI 自己，要放在它碰不到的地方。

{% include gmf-live-store/fig-risk.html %}

我設的 10 美元上限，這次沒擋到什麼。錢包裡不到 5 美元，錢會先花完。想讓上限也擋得到，剩下的額度要比餘額低。

不過第一天先別動它。上限看的是過去 24 小時，換幣的 5 美元也算在裡面。馬上調到 2 美元，連那張照片都買不了。等買完、把不用的錢轉走，再調低。

## 沒收到回覆，先問，不要重買 {#twice}

網路會斷。錢可能已經付了，回覆卻掉在半路。

{% include gmf-live-store/fig-twice.html %}

每張付款單有自己的票號，兌現過就不能再用，所以同一張不會扣兩次。<sup><a href="#gl-ref-13" aria-label="來源 13">[13]</a></sup> 會多付的，是又簽了一張。Coinbase 的說明也提醒，自動付款時再叫它買一次，可能就是再付一次。<sup><a href="#gl-ref-3" aria-label="來源 3">[3]</a></sup>

問到已經付了，照片卻沒來？GMF 商店認得付過錢的錢包，貼上這句：

<div class="gl-copy">
  <div>
    <p>我付過錢了，但照片沒收到。用同一個錢包重新下單 Pinky，店家會認出上一筆，把照片補給我。</p>
  </div>
  <button type="button" hidden>複製這段</button>
</div>

店家會把上一張單補給你，不會再收一次。錢包裡要留著 1 USDC，因為店家會先檢查餘額，不夠就不往下做。別家店不一定有這個做法，要先問店家。

## 五美元到了 Base，錢卻沒有過橋 {#bridge}

第二關我把 5 USDC 從 Solana 換到 Base。看起來像錢走過一座橋，兩邊的帳本寫的不是這樣。

{% include gmf-live-store/fig-bridge.html %}

比較像有人代墊。你把 5 美元留在 Solana，業者先用自己在 Base 的錢墊給你，再回 Solana 領走你留下的。我這次走的是 Mayan Swift，兩邊的紀錄寫著同一個訂單編號。<sup><a href="#gl-ref-15" aria-label="來源 15">[15]</a></sup> 這類服務也常叫跨鏈橋，只是這座橋上沒有錢在跑。

少掉的 0.07 分成兩塊：0.05 進了另外兩個帳戶，剩下不到 0.02 是業者領 4.95、付 4.93 的差額。

兩條鏈各記各的帳。錢還在 Solana 的時候，付不了只收 Base 的店。

## 開店的人看這裡：報價單要過得了錢包的檢查 {#seller}

我第一次叫它買，錢包說這張報價單不能付，沒有扣款。我改了三格，就買到了。

<table class="gl-table gl-fields gl-lab gl-seller">
  <thead><tr><th scope="col">報價單上的</th><th scope="col">原本</th><th scope="col">改成</th></tr></thead>
  <tbody>
    <tr><th scope="row">付款期限<br><code>maxTimeoutSeconds</code></th><td data-th="原本">900 秒</td><td data-th="改成">300 秒</td></tr>
    <tr><th scope="row">自己加的欄位<br><code>extensions</code></th><td data-th="原本">只有內容 <code>info</code></td><td data-th="改成">補上格式說明 <code>schema</code></td></tr>
    <tr><th scope="row">付款方式<br><code>assetTransferMethod</code></th><td data-th="原本">寫明 <code>eip3009</code></td><td data-th="改成">拿掉，規格預設就是它<sup><a href="#gl-ref-11" aria-label="來源 11">[11]</a></sup></td></tr>
  </tbody>
</table>

三格一起改，所以我不知道卡在哪一格。照規格看，漏寫的只有第二格，另外兩格本來就允許。<sup><a href="#gl-ref-7" aria-label="來源 7">[7]</a></sup> 可是錢包有自己的檢查，Coinbase 也寫明，不是每張報價單都付得了。<sup><a href="#gl-ref-3" aria-label="來源 3">[3]</a></sup>

照規格寫只是第一步，上線前要拿真的錢包試一次。付款期限可以參考別人：我抽查了幾次 Coinbase 的目錄，收 Base 的報價單大多寫 300 秒，占 65% 到 80%。<sup><a href="#gl-ref-8" aria-label="來源 8">[8]</a></sup>

## 換你試 {#try}

店在這裡：[GMF 商店](https://gmf-studio-live.swanky-hsiao.workers.dev/)。照[第三關](#buy)先問能不能付，不花錢。喜歡那隻貓，再說「買」。

想比較 AI 付款的其他做法，看〈[AI 幫我挑好了交換禮物，最後還是我自己結帳]({{ '/technical/x402-agent-commerce-field-guide/' | relative_url }})〉。

## 我試到哪裡，參考資料 {#sources}

<table class="gl-table">
  <thead><tr><th scope="col">項目</th><th scope="col">狀態</th></tr></thead>
  <tbody>
    <tr><th scope="row">在台灣把錢包接上 ChatGPT</th><td data-th="狀態">做到了，就是上面的截圖</td></tr>
    <tr><th scope="row">讓 ChatGPT 讀出餘額</th><td data-th="狀態">做到了</td></tr>
    <tr><th scope="row">從 Solana 轉 5 USDC，再換到 Base</th><td data-th="狀態">做到了，<a href="https://solscan.io/tx/3tUK5EdvecpTRHhW9BzF6TaiR7v19qBExXumPzprf29RXtQJnXDmvSDKJGzmiyzmeiNC5Bx1bKo5jQfvfVjo3AZQ">兌換紀錄</a></td></tr>
    <tr><th scope="row">買下 Pinky，付 1 USDC</th><td data-th="狀態">做到了，<a href="https://basescan.org/tx/0xfed14707c74cf343e742858f3d3c27d592f739904c62e58b51c7d5cf366145b6">付款紀錄</a></td></tr>
    <tr><th scope="row">付了錢沒收到照片，重新下單拿回來</th><td data-th="狀態">商店的自動測試過了，還沒用 ChatGPT 試過</td></tr>
    <tr><th scope="row">把剩下的錢轉回來</th><td data-th="狀態">還沒試</td></tr>
    <tr><th scope="row">用信用卡買 USDC、選「每筆都問」</th><td data-th="狀態">沒試</td></tr>
  </tbody>
</table>

買家和店家都是我，所以這是測試，不是銷售成績。第一次其實沒買成，經過寫在[開店的人看這裡](#seller)。

以上是 2026 年 12 月 26 日的狀態。ChatGPT 和 Coinbase 的畫面常改，跟截圖不同時，以官方說明為準。

- **[1]** <a id="gl-ref-1" href="https://genai.owasp.org/llmrisk/llm01-prompt-injection/">OWASP：LLM01 提示注入</a>。
- **[2]** <a id="gl-ref-2" href="https://help.openai.com/en/articles/12584461">OpenAI：Connecting custom MCP servers</a>，方案與裝置限制。
- **[3]** <a id="gl-ref-3" href="https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/wallet-mcp.md">Coinbase：Wallet MCP</a>，誰簽名、每日上限怎麼算、x402 付款與回覆遺失。
- **[4]** <a id="gl-ref-4" href="https://max-api.maicoin.com/api/v3/currencies">MAX 交易所：幣種與提領網路</a>、<a href="https://max-api.maicoin.com/api/v3/markets">最小下單量</a>（公開資料）。
- **[5]** <a id="gl-ref-5" href="https://api.bitopro.com/v3/provisioning/currencies">BitoPro 交易所：幣種與提領網路</a>（公開資料）。
- **[6]** <a id="gl-ref-6" href="https://modelcontextprotocol.io/docs/getting-started/intro">MCP 官方介紹</a>。
- **[7]** <a id="gl-ref-7" href="https://github.com/x402-foundation/x402/blob/main/specs/x402-specification-v2.md">x402 規格第 2 版</a>。
- **[8]** <a id="gl-ref-8" href="https://api.cdp.coinbase.com/platform/v2/x402/discovery/resources?limit=1">Coinbase：x402 服務目錄</a>（公開資料），總數看最後面的 <code>total</code>。
- **[9]** <a id="gl-ref-9" href="https://www.rfc-editor.org/rfc/rfc2068.html#section-10.4.3">RFC 2068：HTTP/1.1，402</a>，1997 年 1 月。
- **[10]** <a id="gl-ref-10" href="https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.3">RFC 9110：HTTP Semantics，402</a>，2022 年 6 月。
- **[11]** <a id="gl-ref-11" href="https://github.com/x402-foundation/x402/blob/main/specs/schemes/exact/scheme_exact_evm.md">x402：固定金額付款的規格</a>，誰送出交易、誰付手續費、哪些欄位不能改。
- **[12]** <a id="gl-ref-12" href="https://facilitator.payai.network/supported">PayAI：支援的網路與送出地址</a>（公開資料）。
- **[13]** <a id="gl-ref-13" href="https://eips.ethereum.org/EIPS/eip-3009">EIP-3009：Transfer With Authorization</a>，先簽名、別人代送的轉帳。
- **[14]** <a id="gl-ref-14" href="https://eips.ethereum.org/EIPS/eip-7702">EIP-7702：Set Code for EOAs</a>，讓一般錢包掛上程式。
- **[15]** <a id="gl-ref-15" href="https://docs.mayan.finance/architecture/swift">Mayan：Swift</a>，誰代墊、怎麼領回，和兩邊的合約地址。

<aside class="gl-thanks" aria-labelledby="gl-thanks">
  <div class="gl-thanks-cats" aria-hidden="true">
    <img src="{{ '/assets/img/technical/gmf-live-x402-store/pinky.jpg' | relative_url }}" width="1024" height="1024" loading="lazy" alt="">
    <img src="{{ '/assets/img/technical/gmf-live-x402-store/kiki.jpg' | relative_url }}" width="1024" height="1024" loading="lazy" alt="">
  </div>
  <div>
    <p class="gl-thanks-title" id="gl-thanks">這篇有幫到你嗎？</p>
    <p>如果這篇文章，或是我的專欄對你有幫助，歡迎照著上面的步驟做一遍，叫你的 AI 買一張貓咪照片，就當作贊助我 1 美元。照片原檔和商用授權書一樣會給你。</p>
    <p class="gl-thanks-go"><a class="gl-btn" href="#connect">從第一關開始</a> <a href="https://gmf-studio-live.swanky-hsiao.workers.dev/" onclick="if(window.gtag){gtag('event','gmf_store_click',{cta_position:'article_end',from_page:'{{ page.url }}'});}">先看兩張照片 &rarr;</a></p>
  </div>
</aside>

{::nomarkdown}
<script>
  document.querySelectorAll('.gl-copy').forEach(function (box) {
    var button = box.querySelector('button'), text = box.querySelector('div');
    if (!navigator.clipboard) return;
    button.hidden = false;
    button.addEventListener('click', function () {
      navigator.clipboard.writeText(text.innerText.trim()).then(function () {
        button.textContent = '複製好了';
        setTimeout(function () { button.textContent = '複製這段'; }, 1800);
      });
    });
  });
  // 真的去店裡問一次價：不帶錢包，拿回 402 和報價單，把表格換成剛拿到的值
  (function () {
    var box = document.querySelector('.gl-ask');
    if (!box || !window.fetch || !window.AbortController || !window.TextDecoder) return;
    var bar = box.querySelector('.gl-ask-bar'), button = bar.querySelector('button'), label = button.querySelector('span'), say = bar.querySelector('p'), guest = '';
    var clock = function (ms) { return new Date(ms).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false }); };
    bar.hidden = false;
    button.addEventListener('click', function () {
      var start = Date.now(), stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, 12000);
      var headers = { 'content-type': 'application/json' };
      if (guest) headers['X-GMF-Guest'] = guest;
      button.disabled = true; bar.classList.remove('is-in'); say.textContent = '敲門中…';
      fetch(box.dataset.shop, { method: 'POST', headers: headers, body: '{"sku":"pinky"}', signal: stop.signal }).then(function (res) {
        var sheet = res.headers.get('PAYMENT-REQUIRED');
        guest = res.headers.get('X-GMF-Guest') || guest;
        if (res.status !== 402 || !sheet) { say.textContent = '店裡回了 ' + res.status + '，這次沒有開報價單。晚點再試。'; return; }
        var quote = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(sheet), function (c) { return c.charCodeAt(0); })));
        var want = quote.accepts[0], mine = ((quote.extensions || {}).gmf || {}).info || {};
        box.querySelectorAll('[data-k]').forEach(function (cell) {
          var v = String(want[cell.dataset.k]);
          cell.textContent = /^0x.{20,}/.test(v) ? v.slice(0, 6) + '…' + v.slice(-4) : v;
        });
        box.querySelector('[data-m="amount"]').textContent = want.amount / 1e6 + ' USDC';
        box.querySelector('[data-m="time"]').textContent = '簽好以後，' + want.maxTimeoutSeconds / 60 + ' 分鐘內要付完';
        say.innerHTML = '<b>402</b> 先付款。花了 ' + ((Date.now() - start) / 1000).toFixed(1) + ' 秒，上面六格換成你剛拿到的這張。';
        if (mine.id && mine.expiresAt) say.append('編號 ' + String(mine.id).slice(0, 8) + '，' + clock(mine.expiresAt) + ' 失效。');
        void bar.offsetWidth; bar.classList.add('is-in'); label.textContent = '再敲一次';
      }).catch(function () {
        say.textContent = '這次沒連上店家，晚點再試。上面六格沒有變。';
      }).then(function () { clearTimeout(timer); button.disabled = false; });
    });
  })();
</script>
{:/nomarkdown}
