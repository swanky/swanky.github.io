---
title: "當 NFT 擁有 AI 大腦和自己的錢包，買下它的人究竟買到了什麼？"
seo_title: "Agent NFT 買到什麼？從 ERC-8004、ERC-8217、ERC-6551 到 x402 付款與退款判定"
date: 2026-12-17
last_modified_at: 2026-12-19
published: true
categories: [technical]
tags: [web3, nft, ai-agent, erc-8004, erc-8217, erc-6551, x402, polymarket, oracle]
layout: article
cover_image: /assets/img/linkedin/agent-nfts-identity-wallet-binding.jpg
cover_alt: "史旺姬把機器狐的角色卡插進機台，機器狐身上的金色線纜還連著原來的皮夾。"
hero_image: true
use_glightbox: true
cta_context: web3
related_posts:
  - nft-new-uses-market-reality
  - ai-agent-wallet-permission-boundaries
  - x402-agent-commerce-field-guide
description: "從 Normies 的一筆登記和我的 CloneX 接案假想，拆解 Agent NFT 轉手後的控制權。試著替 AI 換行事曆、核對收款人，再判一筆雨天退款。"
keywords: Agent NFT, AI 代理, NFT 所有權, CloneX, Normies, ERC-8004, ERC-8217, ERC-6551, ERC-8048, OpenSea, SeaDrop, AgentNFTs.io, x402, 預測市場, Polymarket, Oracle, 預言機, 收款地址, 史旺基
extra_css: |
  .article-header h1 { font-size: clamp(1.65rem, 8vw, 2.625rem); line-height: 1.27; }
  @media (min-width: 768px) {
    .article-header h1 { max-width: 16.4em; text-wrap: pretty; }
  }
  .post-content h2 { scroll-margin-top: .7rem; }
  .post-content .agent-illustration figcaption { text-wrap: balance; }
  .post-content .agent-check { margin: 1.35em 0; padding: .95em 1.1em; border-left: 4px solid var(--c-gold); background: var(--c-paper-2); }
  .agent-check summary { cursor: pointer; font-weight: 700; line-height: 1.65; }
  .agent-check[open] summary { margin-bottom: 1em; }
  .agent-check > :last-child { margin-bottom: 0; }
  .post-content code { white-space: normal; overflow-wrap: anywhere; }
  .post-content .agent-illustration img { display: block; width: 100%; height: auto; }
  .agent-illustration .agent-wide { display: block; }
  .agent-illustration .agent-tall { display: none; }
  .post-content .agent-counts { display: table; font-variant-numeric: tabular-nums; }
  .post-content .agent-counts :is(th, td) { padding: .65rem .5rem; vertical-align: middle; }
  .post-content .agent-counts :is(th, td):not(:first-child) { text-align: right; }
  .post-content .agent-counts th { font-size: .9rem; letter-spacing: 0; }
  .post-content .agent-lab { margin: 1.7em 0; border-radius: var(--r-md); border: 1px solid var(--c-line-2); background: #fff; color: var(--c-ink); font-size: 1rem; line-height: 1.65; font-variant-numeric: tabular-nums; }
  .agent-lab .agent-heading { background: #172c43; color: #fff; padding: .85em 1.2em; border-radius: var(--r-md) var(--r-md) 0 0; }
  .agent-heading span { display: block; color: #ffda7d; font-size: .9em; font-weight: 700; letter-spacing: .04em; }
  .agent-heading b { display: block; font-size: 1.16em; }
  .agent-body { padding: 1em 1.2em 1.2em; }
  .agent-controls { display: flex; flex-wrap: wrap; gap: .5em; margin: 0 0 .9em; }
  .agent-controls[hidden] { display: none; }
  .agent-controls label { cursor: pointer; display: flex; align-items: center; gap: .6em; padding: .5em .75em; margin: 0; border: 1px solid #b9ad96; border-radius: 10px; min-height: 46px; font-weight: 600; }
  .agent-controls label:has(input:checked) { background: var(--c-gold-tint); border-color: var(--c-gold-deep); }
  .agent-controls input { width: 1.15em; height: 1.15em; margin: 0; accent-color: #172c43; }
  .agent-controls label:focus-within, .agent-check summary:focus-visible { outline: 3px solid #35608d; outline-offset: 2px; }
  .agent-controls select { min-height: 46px; padding: .3em; max-width: 100%; color: var(--c-ink); background: var(--c-paper); border: 1px solid #b9ad96; border-radius: 10px; font: inherit; }
  .agent-line { display: flex; justify-content: space-between; align-items: baseline; gap: .6em; padding: .5em 0; border-bottom: 1px dashed var(--c-line-2); }
  .agent-line small { display: block; color: var(--c-muted); font-size: .91em; }
  .agent-line b { text-align: right; flex-shrink: 0; }
  .agent-result { margin-top: 1em; padding: .8em 1em; background: var(--c-paper-2); border-left: 4px solid var(--c-gold); }
  .agent-result[data-match="yes"] { background: #e7f4f1; border-color: #18654d; }
  .agent-result b { display: block; margin-bottom: .15em; }
  .agent-result[data-match="no"] { background: #fff2e7; border-color: #b35320; }
  .post-content .agent-check .agent-code { background: #172c43; color: white; padding: .9em; border-radius: var(--r-sm); white-space: pre-wrap; font-family: Consolas, monospace; font-size: .92rem; overflow-wrap: anywhere; }
  @media (max-width: 680px) {
    .back-to-top { display: none !important; }
    .agent-illustration .agent-wide { display: none; }
    .agent-illustration .agent-tall { display: block; }
    .agent-body, .agent-lab .agent-heading, .post-content .agent-check { padding: .85em; }
    .agent-controls { display: grid; }
    .agent-controls label:has(select) { display: grid; border: 0; padding: 0; gap: .2em; }
    .agent-controls select { width: 100%; }
  }
---

如果我收藏的 CloneX 能替我接攝影案，我會先教它拒絕一個看起來有空的時段。

假設我下午兩點拍完上一場，三點有人想約外拍。行事曆上三點確實是空的。可是我還要收器材、換地點、重新打燈。如果兩場之間至少要留九十分鐘，助理就該回覆「最快可以約三點半」。

CloneX 是我收藏的數位角色。上面這套預約服務是我的假想。能代人查行事曆、套用規則、回覆客人的這類人工智慧（AI）程式，叫做 **AI 代理**。

假如有一天我賣掉這個角色，我很樂意把這條接案規則交給買家。至於來拍照的客人叫什麼名字、電話幾號，我可不打算一起賣。

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>買下角色，你就成了這枚 NFT 的持有人。</strong>能不能改代理設定，要看合約。能不能繼續接案，還要看程式、帳號和服務怎麼交接。</li>
    <li><strong>能改收款地址，跟能花裡面的錢是兩回事。</strong>有些角色轉手後，名冊仍然留著賣家的收款地址。</li>
    <li><strong>我願意為能接手的服務加價。</strong>先撤掉賣家的測試權限，再試一次預約、付款核對和退款判定，才知道這套服務還剩多少。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="本文大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part">
      <span class="article-toc-part-title">當 NFT 開始替你工作</span>
      <ol class="article-toc-items">
        <li><a href="#mina">一個已經登記的角色，Mina</a></li>
        <li><a href="#awake">市場數字算進了哪些代理</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">買家接手了什麼</span>
      <ol class="article-toc-items">
        <li><a href="#roles">身分、管理權與錢包</a></li>
        <li><a href="#transfer">轉手後，錢包裡的錢歸誰管</a></li>
        <li><a href="#authority">換行事曆，試一次接案</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">交接後的第一張訂單</span>
      <ol class="article-toc-items">
        <li><a href="#payment">試算訂金會匯給誰</a></li>
        <li><a href="#rain">試判下雨該不該退訂金</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">成交前的驗收</span>
      <ol class="article-toc-items">
        <li><a href="#handover">我會請賣家做的四個測試</a></li>
        <li><a href="#sources">參考資料與查核日期</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 從第 93 號像素小人，查到 AI 代理 Mina {#mina}

NFT（Non-Fungible Token，非同質化代幣）是有獨立編號的代幣，可以在區塊鏈上查到持有它的地址。以收藏角色來說，即使同一個人買了第 93 號和第 94 號，也可以只賣掉其中一枚。[[14]](https://eips.ethereum.org/EIPS/eip-721)

有些專案讓角色的持有人管理一筆 AI 代理的登記，例如更新介紹網址。角色換了人，這項管理權也跟著走。這是本文談的 **Agent NFT**。[[15]](https://eips.ethereum.org/EIPS/eip-8004)[[16]](https://eips.ethereum.org/EIPS/eip-8217)

如果只是替我排時間，用一般的預約軟體就夠了。NFT 吸引我的地方是，假如不同平台都能認出同一個代理，我換掉背後的 AI 模型，老客人仍有辦法認出它，接手的人也能沿用這筆身分。至於以前的評價能不能帶過去，還得看新平台採信哪些紀錄。

以太坊上有一群叫 Normies 的像素小人。照專案說明，收藏者可以選擇「喚醒」角色，讓它有名字和個性，能跟持有人聊天、進競技場玩遊戲。角色轉手，改過的像素和代理身分也跟著走。[[1]](https://www.normies.art/start)[[2]](https://www.normies.art/lab/agentic)

我挑了一個來查。從[角色 93 號的登記](https://api.normies.art/agents/binding/93)查到代理編號 **32340**，再從[代理 32340 反查](https://api.normies.art/agents/by-agent-id/32340)，回到同一個系列的 **93**。它叫 **Mina**。[[3]](https://api.normies.art/agents/binding/93)[[4]](https://api.normies.art/agents/by-agent-id/32340)[[6]](https://api.normies.art/agents/metadata/93)

<figure class="agent-illustration">
  <a href="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/mina.svg' | relative_url }}" class="portfolio-lightbox agent-wide" data-gallery="agent-nft-handover" data-type="image">
    <img src="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/mina.svg' | relative_url }}" width="1200" height="432" alt="以太坊的綁定紀錄把角色 93 對應到代理 32340。代理登記提供網址，介紹檔由 Normies 網站供應。">
  </a>
  <a href="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/mina-mobile.svg' | relative_url }}" class="portfolio-lightbox agent-tall" data-gallery="agent-nft-handover-mobile" data-type="image">
    <img src="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/mina-mobile.svg' | relative_url }}" width="400" height="510" alt="以太坊的綁定紀錄把角色 93 對應到代理 32340。代理登記提供網址，介紹檔由 Normies 網站供應。">
  </a>
  <figcaption>金色是鏈上登記，藍色是網站回覆。自製圖解，依據<a href="https://www.normies.art/lab/agentic">[2]</a><a href="https://api.normies.art/agents/binding/93">[3]</a><a href="https://api.normies.art/agents/by-agent-id/32340">[4]</a><a href="https://etherscan.io/tx/0x66c8660ba99eed1aeb89902855ebf01d446a330a8cc9c3eee34b8244b6d94153">[5]</a><a href="https://api.normies.art/agents/metadata/93">[6]</a>。點圖可放大。</figcaption>
</figure>

兩個查詢都來自 Normies。我又打開[以太坊上的那筆交易](https://etherscan.io/tx/0x66c8660ba99eed1aeb89902855ebf01d446a330a8cc9c3eee34b8244b6d94153)，在交易留下的紀錄裡找到這兩個編號。[[5]](https://etherscan.io/tx/0x66c8660ba99eed1aeb89902855ebf01d446a330a8cc9c3eee34b8244b6d94153)

接著我想知道 Mina 能做什麼。它的[公開介紹](https://api.normies.art/agents/metadata/93)寫著「已啟用」，卻也明列不支援讓程式直接付款的 x402 協議。另一頁[詳細資料](https://api.normies.art/agents/info/93)的互動功能則標成「即將推出」。專案文件說，這一欄是預留的。[[6]](https://api.normies.art/agents/metadata/93)[[7]](https://api.normies.art/agents/info/93)[[8]](https://api.normies.art/llms.txt)

我沒有實際跟 Mina 聊天。假如賣家拿這筆交易向我展示接案能力，我還會請他現場改一次檔期，看 Mina 回覆的時間有沒有跟著變。

<details class="agent-check" markdown="1">
<summary>跟著查一次，分辨鏈上的紀錄與網站現在的回答</summary>

先看[登記交易的事件紀錄](https://etherscan.io/tx/0x66c8660ba99eed1aeb89902855ebf01d446a330a8cc9c3eee34b8244b6d94153#eventlog)，搜尋 `AgentBound`。這筆交易用 `tokenContract` 標出收藏系列（現行 ERC-8217 草案把該欄命名為 `boundAddress`），`tokenId` 是 93，`agentId` 是 32340。同一筆交易的 `Registered` 還記下當時的介紹檔網址（`agentURI`）。另一個系列也能有 93 號，換一份登記簿也能有 32340 號，對照時得連區塊鏈和合約地址一起看。[[5]](https://etherscan.io/tx/0x66c8660ba99eed1aeb89902855ebf01d446a330a8cc9c3eee34b8244b6d94153)[[15]](https://eips.ethereum.org/EIPS/eip-8004)[[16]](https://eips.ethereum.org/EIPS/eip-8217)

接著開[介紹檔](https://api.normies.art/agents/metadata/93)找 `active` 和 `x402Support`。查核時分別為 `true` 和 `false`。[詳細資料](https://api.normies.art/agents/info/93)的 `interactions.status` 和 `mcp.status` 都是 `coming_soon`。這些是專案網站當時送回的內容。網址留在交易紀錄裡，網站日後仍能改變回覆。[[2]](https://www.normies.art/lab/agentic)[[6]](https://api.normies.art/agents/metadata/93)[[7]](https://api.normies.art/agents/info/93)[[8]](https://api.normies.art/llms.txt)

</details>

## 27,680 筆登記，算不出有幾個代理在工作 {#awake}

Bankless 作者 William M. Peaster 認為，讓收藏角色替人做事，可能替 NFT 市場帶來新買氣。身為收藏者，我也會想試。要判斷市場走到哪裡，我會先看「喚醒一個代理」是誰做的。[[9]](https://www.bankless.com/read/agents-could-revive-nfts)

NFT 交易平台 OpenSea 有一套發行工具叫 SeaDrop。官方示範一次替第 1 號到第 50 號角色登記代理。這時候角色甚至還沒正式發行，就可以有五十筆紀錄。[[12]](https://docs.opensea.io/docs/agent-nfts)[[13]](https://raw.githubusercontent.com/ProjectOpenSea/seadrop/b725da39d8bfd88158bb732243ea9720286b3338/src/extensions/ERC721SeaDropAgents.sol)

我下載了 AgentNFTs.io 在 **2026 年 12 月 18 日晚間 11 點 44 分（台灣時間）** 更新的資料。這個網站只收錄依 ERC-8217 這套規格綁定的代理。它把 19,837 筆歸在專案方、7,742 筆歸在持有人，另有 101 筆沒分類。合計 27,680 筆。[[10]](https://agentnfts.io/)[[11]](https://agentnfts.io/api/data)

<table class="agent-counts" aria-label="同一批代理登記中，各鏈有多少筆被網站列為已設錢包">
  <thead><tr><th scope="col">區塊鏈</th><th scope="col">代理登記</th><th scope="col">已設錢包</th></tr></thead>
  <tbody>
    <tr><td>Ethereum</td><td>16,411</td><td>260</td></tr>
    <tr><td>Base</td><td>8,859</td><td>20</td></tr>
    <tr><td>Robinhood Chain</td><td>2,410</td><td>未統計</td></tr>
  </tbody>
</table>

**錢包這一欄，分母得換。** 網站只統計前兩條鏈的錢包。用同樣的範圍重算，280 ÷（16,411 ＋ 8,859）約為 **1.11%**。網站沒交代如何判定「已設錢包」。不能把剩下的都當成無法收款，更算不出有幾個代理賺過錢。[[10]](https://agentnfts.io/)[[11]](https://agentnfts.io/api/data)[[15]](https://eips.ethereum.org/EIPS/eip-8004)

<details class="agent-check" markdown="1">
<summary>下載 154 列統計，自己重算一次</summary>

[下載這次計算用的明細]({{ '/assets/data/agent-nfts-20261218.csv' | relative_url }})，用試算表依 `chain` 分組，加總 `agents` 和 `wallets`。以太坊主網在檔案裡叫 `mainnet`。Robinhood Chain 的 32 列錢包欄都空著，請保留成「未統計」。要對照[即時資料](https://agentnfts.io/api/data)，先看更新時間 `updated` 及 `totals.walletChains`，再從 `rows` 重算。[[11]](https://agentnfts.io/api/data)

改依 `mode` 分組，會看到 Compas 的 10,000 筆和 Loopers 的 7,777 筆都歸在專案方，Normies 的 3,209 筆歸在持有人。這是網站給整個系列的分類。3,209 筆可能有同一人持有好幾個角色，我沒有逐筆查登記人。[[11]](https://agentnfts.io/api/data)

</details>

## 角色、代理與錢包的權限分開看 {#roles}

我教區塊鏈時，會請大家把「我擁有它」這句話講得再具體一點。你能賣掉角色、能把客人的詢價改送到自己的網站，還是能從角色的帳戶付錢給別人？

這三個動作都可以交給區塊鏈上的程式處理。這種程式叫**智慧合約**。合約可以查現在誰持有角色，再決定要不要讓這個人改設定、簽名或動用資產。AI 也得拿到授權，才有辦法代你做其中某個動作。[[14]](https://eips.ethereum.org/EIPS/eip-721)[[15]](https://eips.ethereum.org/EIPS/eip-8004)[[16]](https://eips.ethereum.org/EIPS/eip-8217)[[17]](https://eips.ethereum.org/EIPS/eip-6551)

<figure class="agent-illustration">
  <a href="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/roles.svg' | relative_url }}" class="portfolio-lightbox agent-wide" data-gallery="agent-nft-handover" data-type="image">
    <img src="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/roles.svg' | relative_url }}" width="1200" height="552" alt="ERC-8004 登記代理身分，ERC-8217 記錄代理綁在哪個角色，ERC-6551 另外提供能持有資產的帳戶。">
  </a>
  <a href="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/roles-mobile.svg' | relative_url }}" class="portfolio-lightbox agent-tall" data-gallery="agent-nft-handover-mobile" data-type="image">
    <img src="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/roles-mobile.svg' | relative_url }}" width="400" height="532" alt="ERC-8004 登記代理身分，ERC-8217 記錄代理綁在哪個角色，ERC-6551 另外提供能持有資產的帳戶。">
  </a>
  <figcaption>登記收款地址，不必先替角色開帳戶。自製圖解，依據<a href="https://eips.ethereum.org/EIPS/eip-8004">[15]</a><a href="https://eips.ethereum.org/EIPS/eip-8217">[16]</a><a href="https://eips.ethereum.org/EIPS/eip-6551">[17]</a>。點圖可放大。</figcaption>
</figure>

圖中的 ERC 是以太坊開發者用來約定程式怎麼互通的規格編號。把它們放回我的工作室，就能看出每一份各管哪件事。

- **登記身分（ERC-8004）。** 讓客人找得到代理編號、介紹檔和登記的收款地址。這份草案也設計了另外兩種登記簿，分別記錄他人的評價和驗證結果。登記本身沒有替服務品質打分數。[[15]](https://eips.ethereum.org/EIPS/eip-8004)
- **綁定角色（ERC-8217）。** 讓人查出哪一個角色控制這筆代理登記。管理者能做哪些事，由負責綁定的合約決定。[[16]](https://eips.ethereum.org/EIPS/eip-8217)
- **讓角色持有資產（ERC-6551）。** 可以另配一個能收存資產、執行交易的合約帳戶。同一枚 NFT 可以配好幾個帳戶。每個帳戶都要各自查誰能簽、能做哪些事。[[17]](https://eips.ethereum.org/EIPS/eip-6551)

假如訂金都匯進我自己的錢包，代理只需要把地址告訴客人。我可以讓它接一整年的單，一次都不給它轉帳的權限。這種工作室用不到第三項。

<details class="agent-check" markdown="1">
<summary>讀合約時，為什麼從角色查不到，還得從代理反查？</summary>

以 SeaDrop 為例。假設某系列的 7 號角色綁了 42 號代理，這兩個編號只用來示範，和上面的 Mina 無關。

[打開 SeaDrop 原始碼](https://raw.githubusercontent.com/ProjectOpenSea/seadrop/b725da39d8bfd88158bb732243ea9720286b3338/src/extensions/ERC721SeaDropAgents.sol)，找 `agentOf`。查 `agentOf(7)` 時，程式只看這份合約自己存的紀錄。它把代理編號加一再存，讀到零表示沒有紀錄。因此即使代理編號恰好是零，也能跟「沒登記」分開。收藏者若在發行後直接向綁定合約登記，這個函式就查不到。[[13]](https://raw.githubusercontent.com/ProjectOpenSea/seadrop/b725da39d8bfd88158bb732243ea9720286b3338/src/extensions/ERC721SeaDropAgents.sol)

要補查，可以從該鏈上已核對過地址的綁定合約，找 `AgentBound` 事件。比對系列合約地址和角色編號 7，讀出對應的代理編號。假設查到的是 42。

再向代理登記簿查 `getMetadata(42, "agent-binding")`，核對它記錄的綁定合約地址。向那份合約查 `bindingOf(42)`，確認代幣規格、系列合約地址和編號 7 都吻合。最後回到登記簿查 `getAgentWallet(42)`，才知道代理登記的收款地址。[[12]](https://docs.opensea.io/docs/agent-nfts)[[15]](https://eips.ethereum.org/EIPS/eip-8004)[[16]](https://eips.ethereum.org/EIPS/eip-8217)

</details>

## 轉手後，原來的收款地址可能還在 {#transfer}

[先前談 NFT 新用途]({% post_url 2026-09-25-nft-new-uses-market-reality %}#agents)時，我寫過一條規則，代理身分換了主人，原本登記的收款地址就會清空。OpenSea 的文件卻提醒買家，買完要記得自己換地址。[[12]](https://docs.opensea.io/docs/agent-nfts)[[15]](https://eips.ethereum.org/EIPS/eip-8004)

兩份文件裡，買家拿到的是不同的 NFT。

<figure class="agent-illustration">
  <a href="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/transfer.svg' | relative_url }}" class="portfolio-lightbox agent-wide" data-gallery="agent-nft-handover" data-type="image">
    <img src="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/transfer.svg' | relative_url }}" width="1200" height="532" alt="直接轉讓代理身分會清空收款欄，依 SeaDrop 做法轉讓綁定的角色則會保留原地址。">
  </a>
  <a href="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/transfer-mobile.svg' | relative_url }}" class="portfolio-lightbox agent-tall" data-gallery="agent-nft-handover-mobile" data-type="image">
    <img src="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/transfer-mobile.svg' | relative_url }}" width="400" height="580" alt="直接轉讓代理身分會清空收款欄，依 SeaDrop 做法轉讓綁定的角色則會保留原地址。">
  </a>
  <figcaption>同樣換主人，清不清空要看轉手的是哪一枚 NFT。自製圖解，依據<a href="https://docs.opensea.io/docs/agent-nfts">[12]</a><a href="https://eips.ethereum.org/EIPS/eip-8004">[15]</a><a href="https://eips.ethereum.org/EIPS/eip-8217">[16]</a>。點圖可放大。</figcaption>
</figure>

**直接買代理身分。** ERC-8004 用一枚 NFT 代表登記簿裡的身分。這枚 NFT 轉手，草案規定要清空收款欄，等新持有人重新驗證錢包。原錢包裡的錢留在原處。[[15]](https://eips.ethereum.org/EIPS/eip-8004)

**買綁了代理的角色。** 在 SeaDrop 的做法裡，角色轉手後，新主人取得管理權。代理身分那枚 NFT 的持有人沒變，所以沒有觸發清空規則。收款地址和介紹檔網址都還在，OpenSea 建議買家把兩項都重設。[[12]](https://docs.opensea.io/docs/agent-nfts)[[16]](https://eips.ethereum.org/EIPS/eip-8217)

**假如角色真有自己的帳戶，餘額也得驗。**

ERC-6551 規格舉了個例子。買家看到帳戶裡有 10 枚以太幣，出價 11 枚。賣家先領走 10 枚，再接受出價。買家拿到角色，也接管了帳戶。**帳戶餘額是零。** 這是規格作者用來提醒交易平台的假設案例。[[17]](https://eips.ethereum.org/EIPS/eip-6551)

我的出價原則很簡單。除非成交時能一併檢查約定的資產還在，少了就取消交易，否則我只替角色本身出價。光是成交前看一眼餘額，時間上就差了一步。

<details class="agent-check" markdown="1">
<summary>更改收款地址、簽出資產、授權賣出角色，分別查什麼？</summary>

**收款。** ERC-8004 的 `agentWallet` 一開始填入身分持有人的地址。要改成另一個錢包，得向 `setAgentWallet` 提供新錢包的控制證明。一般帳戶用 EIP-712 簽署指定格式的資料，合約錢包則透過 ERC-1271 驗證簽名。這不會交出舊錢包的控制權。[[15]](https://eips.ethereum.org/EIPS/eip-8004)

在 [Mina 的登記交易](https://etherscan.io/tx/0x66c8660ba99eed1aeb89902855ebf01d446a330a8cc9c3eee34b8244b6d94153#eventlog)裡搜尋 `agentWallet`，會找到兩次寫入。事件 290 先填入綁定合約的地址，事件 292 又清空了。只讀到第一筆就停，會以為已經找到了收款人。這兩筆事件只反映登記當時的變化。今天要付款仍得重新查。若查到的是零地址，先停下來，請對方提供有效的收款資料。[[5]](https://etherscan.io/tx/0x66c8660ba99eed1aeb89902855ebf01d446a330a8cc9c3eee34b8244b6d94153)[[15]](https://eips.ethereum.org/EIPS/eip-8004)

**支出。** ERC-6551 的代幣綁定帳戶預設認可目前的 NFT 持有人為簽署者，但允許額外規則排除持有人或授權其他人。我會查 `isValidSigner`、實際執行交易的函式和留給第三人的權限。地址可以維持不變，能操作它的人卻換了。[[17]](https://eips.ethereum.org/EIPS/eip-6551)

**轉讓。** ERC-721 是這裡用的 NFT 規格。轉手會清掉針對這一枚的授權。賣家如果另外透過 `setApprovalForAll` 授權某平台管理自己在該系列的所有 NFT，賣掉其中一枚並不會撤回這項授權。它仍影響賣家手上其他同系列收藏，也不會自動變成買家給平台的授權。[[14]](https://eips.ethereum.org/EIPS/eip-721)

</details>

## 換了主人的 AI，讀的是誰的行事曆？ {#authority}

回到我那個假想的 CloneX。今天我把角色和接案服務一起賣給另一間工作室。新的攝影師也想保留九十分鐘的準備時間，雙方同意交接這條規則，客戶資料各自保管。

接下來有三個交接測試，依序試預約、訂金和退款。先從預約開始。我會故意讓兩份測試行事曆不一樣。舊工作室下午一點就收工，新工作室要拍到兩點。客人想約三點。先只換行事曆，再把九十分鐘的規則加回去。

<div class="agent-lab" id="agent-calendar" role="group" aria-label="交接行事曆與接案規則模擬">
  <div class="agent-heading"><span>交接測試 01　預約</span><b>客人想約下午三點</b></div>
  <div class="agent-body">
    <div class="agent-controls" hidden>
      <label><input type="checkbox" id="calendar-switch">改讀新工作室的行事曆</label>
      <label>準備時間<select id="buffer-switch">
        <option value="0">不預留</option>
        <option value="90">90 分鐘</option>
        <option value="60">60 分鐘</option>
      </select></label>
    </div>
    <div class="agent-line"><span>讀到的上一場結束時間</span><b id="calendar-end">舊工作室 13:00</b></div>
    <div class="agent-line"><span>照目前設定，幾點起能約</span><b id="calendar-next">13:00</b></div>
    <div class="agent-result" role="status" aria-atomic="true" data-match="no"><b>AI 會答應三點。交接還沒完成。</b><span>它還在看舊工作室的行事曆，也沒留準備時間。</span></div>
  </div>
</div>

如果約定留九十分鐘，漏掉規則、看錯行事曆，或兩個錯一起犯，三種情況都會答應三點。只看回覆，分不出錯在哪。驗收時，我會請工程團隊列出行事曆來源、上一場的結束時間、套用的規則和算出的最早時段。

現在讓買家自己把準備時間改成六十分鐘。這時三點剛好可以接。換個數字再測一次，才驗得出買家有沒有辦法改規則。

這也影響我怎麼設計這顆「AI 大腦」。客人傳來一句「三點左右能拍嗎」，我會讓語言模型讀懂他想約的時間，讓排程程式去算上一場結束後還要留多久。九十分鐘這個數字，我會單獨存成一項設定。買家換了模型，仍然能改這個數字，不必把我和客人的對話全讀一遍。

即使鏈上設定都改對了，行事曆、模型費用、對話紀錄和排程程式還要分別安排。我希望買家能下載約好的接案規則，換自己的帳號就能重跑。如果品牌只提供代管，我會先問服務到期怎麼續、停辦後能帶走什麼。這會影響我願意多付多少錢。

<details class="agent-check" markdown="1">
<summary>同一個角色有兩處可以存網址，買家能改哪一處？</summary>

一處是代理登記的 `agentURI`。另一處是 SeaDrop 依 ERC-8048 草案另存的角色資料，可以逐項寫入角色設定或對話服務網址。兩處權限分開。先查客服程式實際讀哪一份，再用買家的測試帳號試改。[[12]](https://docs.opensea.io/docs/agent-nfts)[[18]](https://eips.ethereum.org/EIPS/eip-8048)

角色資料先查 `tokenMetadataAuthority()`。如果有指定地址，只有它能寫。若回傳零地址，表示沒指定，接著查 `collectionAuthoritySettings()`。其中 `holderCanWrite` 允許持有人寫自己的角色，`ownerCannotWrite` 禁止合約擁有人寫入。兩者預設都關閉，所以一開始只有合約擁有人能寫。沒指定地址又鎖上 `authorityLocked`，往後就無法再改設定或指定寫入者。[[12]](https://docs.opensea.io/docs/agent-nfts)

ERC-8217 規定，綁定合約地址和綁定對象一旦寫入就不能變，內部授權規則則由合約決定。照 OpenSea 公布的設計，以太坊和 Base 上的綁定合約可以升級，由 Safe 多重簽署錢包管理，四個簽署地址中至少需要三個簽署。這是文件所列的管理方式，我沒有另外核對當下的簽署人。[[12]](https://docs.opensea.io/docs/agent-nfts)[[16]](https://eips.ethereum.org/EIPS/eip-8217)

</details>

## AI 明明核對了收款地址，為什麼還是匯錯人？ {#payment}

現在換到客人這一邊。客人已經用簽約時留的電話，跟新工作室確認這張訂單要付到錢包 **B**。舊錢包 **A** 仍由賣家控制。

假設網站建檔時，從代理名冊抄了一次收款地址。客人的 AI 收到報價後，又把報價上的地址填進轉帳授權。名冊、報價和授權都寫 A，三欄完全一致。**這三欄只提供了一個消息來源。**

x402 是一套讓網站開價、讓程式回傳付款資料的協議。它沒有規定工作室得去代理名冊抄地址。下面是我設計的一種串接方式，舊報價保留開單時的地址。[[19]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/transports-v2/http.md)[[20]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/schemes/exact/scheme_exact_evm.md)

試著只改名冊，看看付款程式準備把錢送到哪裡。再重開報價。這裡只用 A、B 代表地址，不會連接錢包、簽名或匯款。

<div class="agent-lab fox-bill" id="fox-bill" role="group" aria-label="核對名冊、報價與轉帳授權">
  <div class="agent-heading"><span>交接測試 02　訂金</span><b>合約指定由新工作室 B 直接收款</b></div>
  <div class="agent-body">
    <div class="agent-controls fox-switches" hidden>
      <label><input type="checkbox" id="fox-registry">更新代理名冊為 B</label>
      <label><input type="checkbox" id="fox-quote">重開收款人為 B 的報價</label>
    </div>
    <div class="agent-line"><span>代理名冊<small>agentWallet</small></span><b id="fox-agent">A 舊工作室</b></div>
    <div class="agent-line"><span>網站報價<small>payTo</small></span><b id="fox-due">A 舊工作室</b></div>
    <div class="agent-line"><span>買方準備簽給誰<small>to</small></span><b id="fox-to">A 舊工作室</b></div>
    <div class="agent-result fox-answer" role="status" aria-atomic="true" data-match="no"><b>三欄相符，收款人卻錯了。</b><span>報價沿用舊地址，轉帳又照抄報價。合約指定的 B 一次也沒出現。</span></div>
  </div>
</div>

如果工作室另外書面委託平台代收，報價寫平台的地址，跟名冊不同，也可能完全合理。我會要求付款程式先核對代收範圍、期限和本單指定的地址。找不到依據，就請人確認。

還有一個比地址更早就該擋下來的情況。客人只交代「幫我問三點半有沒有空」。即使報價沒錯、預算也夠，**詢價的授權到這裡就用完了。**

<details class="agent-check" markdown="1">
<summary>打開 x402 的程式碼，看付款前究竟比對了什麼</summary>

[先前介紹 x402]({% post_url 2026-11-28-x402-agent-commerce-field-guide %}#x402)時，我用買一份資料當例子。這次假設在能跑以太坊合約的網路上，以支援簽名轉帳的穩定幣 USDC 付訂金。選用 x402 第二版定額付款（`exact`）裡的 ERC-3009 路徑。其他付款方式可能有不同欄位。[[19]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/transports-v2/http.md)[[20]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/schemes/exact/scheme_exact_evm.md)[[21]](https://eips.ethereum.org/EIPS/eip-3009)

**網站開價。** 第一次請求收到 HTTP 402，表示需要付款。回應標頭 `PAYMENT-REQUIRED` 裡的 `accepts` 列出可選方案。我會讓獨立於模型的付款程式，先拿客人核准的訂單核對用途、網路、代幣合約、金額和收款地址 `payTo`。[[19]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/transports-v2/http.md)[[20]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/schemes/exact/scheme_exact_evm.md)

**錢包簽名。** 選定方案後，買方錢包簽一份轉帳授權。裡面有付款人 `from`、收款人 `to`、金額 `value`、生效和失效時間 `validAfter`、`validBefore`，還有一次性的授權編號 `nonce`。簽名也綁定網路和代幣合約。客人訂的是哪一場外拍、下雨怎麼處理，都沒寫進這六欄。程式再用 `PAYMENT-SIGNATURE` 把付款資料送回網站。[[19]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/transports-v2/http.md)[[20]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/schemes/exact/scheme_exact_evm.md)[[21]](https://eips.ethereum.org/EIPS/eip-3009)

**代辦服務核對。** [打開這個版本的驗證程式](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/typescript/packages/mechanisms/evm/src/exact/facilitator/eip3009.ts)，找 `verifyEIP3009`。第 249 行把兩個地址轉成一致的格式再比對，第 295 行把兩個金額轉成整數再比對。下面把變數名稱縮短，保留這兩個拒絕條件。[[22]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/typescript/packages/mechanisms/evm/src/exact/facilitator/eip3009.ts)

<pre class="agent-code" aria-label="核對地址與金額的簡化示意">if (getAddress(auth.to) !== getAddress(quote.payTo))
  return "收款地址不同"

if (BigInt(auth.value) !== BigInt(quote.amount))
  return "金額不同"</pre>

驗證程式還有其他檢查。單看收款人這一關，兩邊都寫 A 就能通過。客人打電話確認的 B，得由買方在簽名前拿來比。

</details>

<details class="agent-check" markdown="1">
<summary>已經簽名，網頁卻逾時了，再按一次會不會付兩次？</summary>

我會先查原訂單。這裡選擇先驗證、後結算的流程。`/verify` 驗證通過，接下來還要由 `/settle` 辦理轉帳，核對 `PAYMENT-RESPONSE` 裡的結果和實際交易。錢已經付了，還要拿到工作室的訂位確認。[[19]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/transports-v2/http.md)[[23]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/x402-specification-v2.md)

如果收到 `settlement_pending`，意思是交易已送出，還沒確認結果。拿回覆裡的網路和交易編號查原交易。ERC-3009 能防止同一份授權被重複使用，但重新簽一張、換掉 `nonce`，兩張就可能各自都有效。[[21]](https://eips.ethereum.org/EIPS/eip-3009)[[23]](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/x402-specification-v2.md)

我會用訂單編號串起報價、授權、入帳和訂位。雙方若支援 x402 的付款識別碼，重試時要沿用原編號，請求內容也要一致。伺服器還留著上次的結果，才有辦法直接回傳。保存期限一過，伺服器可能重新處理付款。查不清楚就交給人對帳。[[24]](https://docs.x402.org/extensions/payment-identifier)

我後來在本機的模擬訂單上試過漏掉回應、拿錯帳本和重送，結果寫在[〈我開了 GMF Studio〉的收據實驗]({{ '/technical/gmf-studio/#receipt' | relative_url }})。

</details>

## AI 怎麼知道什麼時候該退款？ {#rain}

拍外景，我在意的是客人有沒有拍到照片。合約只寫「下雨退訂金」，如果攝影師和客人都同意因雨停拍，附近測站卻只記到幾滴雨，我希望這筆訂金退得出去。

要看清楚「下雨」這兩個字可以差多少，有一筆實際資料很適合拿來試。

2026 年 8 月 30 日，美國國家氣象局的[丹佛日報](https://mesonet.agron.iastate.edu/wx/afos/p.php?e=202608310730&pil=CLIDEN)在降水量那一欄記了 **T**，代表微量。預測市場 Polymarket 有一題問丹佛這天會不會下雨，最後判 **No**。[[25]](https://mesonet.agron.iastate.edu/wx/afos/p.php?e=202608310730&pil=CLIDEN)[[26]](https://polymarket.com/event/where-will-it-rain-on-august-30-2026)

在預測市場，參與者可以買賣「會」或「不會」的份額。事前價格反映參與者的估計，事後則按事先公布的規則結算。丹佛那題指定看 KDEN 測站一整天的降水量，各種降水換算成液態水，至少要有 **0.01 英吋**才算。微量不算。這個 No 回答的是測站有沒有達標。[[26]](https://polymarket.com/event/where-will-it-rain-on-august-30-2026)[[27]](https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution)[[28]](https://web.archive.org/web/20261108184908/https://docs.polymarket.com/concepts/prices-orderbook)

把同一筆觀測拿來試兩份假想的外拍合約。甲約看測站，乙約看現場。試著把降水量調到剛好達標，再讓現場照常拍完。

<div class="agent-lab" id="agent-rain" role="group" aria-label="比較測站和現場兩份退款條款">
  <div class="agent-heading"><span>交接測試 03　退款</span><b>同一天，兩份合約各自怎麼判</b></div>
  <div class="agent-body">
    <div class="agent-controls" hidden>
      <label>指定測站<select id="rain-gauge">
        <option value="trace">微量（T）</option>
        <option value="threshold">剛好 0.01 英吋</option>
        <option value="missing">截止時沒有資料</option>
      </select></label>
      <label>拍攝現場<select id="rain-shoot">
        <option value="stopped">雙方確認因雨停拍</option>
        <option value="finished">雙方確認已拍完</option>
        <option value="dispute">雙方說法不同</option>
      </select></label>
    </div>
    <div role="status" aria-atomic="true">
      <div class="agent-line"><span>甲約看測站<small>當日降水達 0.01 英吋就退</small></span><b id="rain-by-gauge">不退款</b></div>
      <div class="agent-line"><span>乙約看現場<small>雙方確認因雨停拍就退</small></span><b id="rain-by-shoot">全額退款</b></div>
      <div class="agent-result" id="rain-reason">微量沒有達到甲約的門檻。雙方都確認因雨停拍，符合乙約。</div>
    </div>
  </div>
</div>

這兩份合約都假設資料不足或有爭議時，相關條款交由人複核。**我接外拍會選乙約。** 測站有可能在我收工以後才下大雨。若把整天的雨量當條件，客人拿到全部照片，我還是得退訂金。乙約的代價是，雙方意見不同時，得事先講好由誰看停拍紀錄、多久內答覆。

如果退款由鏈上的合約執行，它得有辦法取得鏈外的結果。把外部資料或判定送進區塊鏈、供合約採用的機制，叫做**預言機（Oracle）**。以 Polymarket 採用 UMA 預言機的市場為例，有人先按規則提出結果，其他人有時間提出異議。預言機在這裡處理的是事後認定。事前估計明天下雨的機率，是另一個問題。[[27]](https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution)[[28]](https://web.archive.org/web/20261108184908/https://docs.polymarket.com/concepts/prices-orderbook)

自己的工作室未必要用預言機。假如訂單和退款本來就由工作室處理，我會讓 AI 找出當初簽的條款、列出兩邊提供的證據，交給有退款權限的人核准。客人要查得到退款進度，我還得把實際退回的金額和交易紀錄記在原訂單上。

<details class="agent-check" markdown="1">
<summary>重查丹佛日報，遇到修訂、缺值或有人反對時怎麼辦？</summary>

在[氣候日報](https://mesonet.agron.iastate.edu/wx/afos/p.php?e=202608310730&pil=CLIDEN)搜尋 `PRECIPITATION (IN)`，看下面 `YESTERDAY` 那列第一個觀測值。表尾有 T 的定義。這份報告由美國國家氣象局在當地夏令時間 8 月 31 日凌晨 1 點 30 分發布。[[25]](https://mesonet.agron.iastate.edu/wx/afos/p.php?e=202608310730&pil=CLIDEN)

[市場規則](https://polymarket.com/event/where-will-it-rain-on-august-30-2026)採 KDEN 當地標準時間午夜到下一個午夜。隔天美東時間下午兩點前若有多版日報，取截止前最後一版。截止時仍沒數值，市場判 No。上面的甲約刻意把缺資料改成「人工複核」，避免測站缺報就直接拒退。我找到的日報跟市場結果一致，無法只靠結果認定結算用的就是這一版。[[26]](https://polymarket.com/event/where-will-it-rain-on-august-30-2026)

依 Polymarket 公布的 UMA 流程，第一次提案後有兩小時可以提出異議。有人挑戰，就再提一次。第二次也被挑戰，才交給 UMA 代幣持有人投票。這是流程說明，我沒有證據顯示丹佛這題曾進入投票。[[27]](https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution)

</details>

<details class="agent-check" markdown="1">
<summary>如果原先有八成把握，最後判 No，預測誤差怎麼算？</summary>

假設「會」的畫面報價是 0.80 美元，對應八成的隱含機率。Polymarket 一般顯示最高買價和最低賣價的中點，價差超過 0.10 美元才改用最近成交價。八成是教學假設，沒有用到丹佛當天的行情。[[28]](https://web.archive.org/web/20261108184908/https://docs.polymarket.com/concepts/prices-orderbook)

採二元預測常用的布萊爾分數（Brier score），把「會」記作 1、「不會」記作 0。這一題的誤差是（0.8 − 0）² ＝ 0.64。改猜五成，誤差降為 0.25。分數越低，預測越接近結果。要看長期表現，得累積多題再算平均。可以到[我的預測市場計分工具]({% post_url 2026-11-29-taiwan-election-polymarket-scorecard %}#pm-calc)自己試。[[29]](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html)

</details>

## 成交前，先撤掉賣家的測試權限 {#handover}

我收藏一個喜歡的角色，光是喜歡就有理由買。如果賣家要我為它累積的接案能力另外付錢，我想看的是原團隊退出以後，這份能力能留下多少。

身為大型電信業技術主管，我會在測試環境做四件事。用假訂單和測試帳號，不帶入客戶資料，也不用真的轉帳。

1. **換掉原團隊。** 先存一張舊報價，記下服務網址、接單帳號和收款人。換成新團隊的模型帳號、行事曆和收款設定，撤掉舊帳號的存取權。確認舊團隊不能再改，新團隊還能回覆。
2. **試兩個接近的時間。** 上一場下午兩點結束，三點得拒絕，三點半可以接。再讓買家把準備時間改成六十分鐘，三點應該就能接。
3. **故意拿錯報價。** 名冊已改成 B，舊報價仍寫 A。付款程式應該在簽名前停下來。換成新報價，再模擬一次付款成功、訂位回覆逾時，確認不會重複付款。
4. **重跑一張雨天訂單。** 測站記微量，雙方確認停拍。查原訂單採用哪一份條款、誰能核准、退款從哪個帳戶支出。再把其中一方的確認拿掉，看系統會不會等人處理。

也可以到[AI 付款與預測市場的六幕練習]({{ '/education/crypto/learn/agent-payments-and-prediction/' | relative_url }})，試試同一筆金額，改了用途或代收約定，付款判斷怎麼變。

如果換成我買這個 CloneX，我最想看到的是賣家登出以後，我把九十分鐘改成六十分鐘，用自己的行事曆接下三點那一場。

<script type="module" src="{{ '/assets/js/agent-nft-handover.js' | relative_url }}"></script>

## 參考資料 {#sources}

2026 年 12 月 18 日重新查核。Normies 的角色資料和市場統計以查詢當時為準。合約與付款程式連到本次核對的版本。CloneX 接案、付款串接及兩份外拍合約都是教學設計，沒有實際接單或轉帳。

- **[1]** [Normies，新手指南與角色轉讓說明](https://www.normies.art/start)
- **[2]** [Normies，喚醒方式與代理介紹檔](https://www.normies.art/lab/agentic)
- **[3]** [Normies，從角色 93 查綁定紀錄](https://api.normies.art/agents/binding/93)
- **[4]** [Normies，從代理 32340 反查角色](https://api.normies.art/agents/by-agent-id/32340)
- **[5]** [Etherscan，以太坊第 25088233 個區塊中的登記交易](https://etherscan.io/tx/0x66c8660ba99eed1aeb89902855ebf01d446a330a8cc9c3eee34b8244b6d94153)
- **[6]** [Normies，Mina 的公開介紹檔](https://api.normies.art/agents/metadata/93)
- **[7]** [Normies，Mina 的服務狀態與角色設定](https://api.normies.art/agents/info/93)
- **[8]** [Normies，公開查詢欄位及適用範圍](https://api.normies.art/llms.txt)
- **[9]** [Bankless，William M. Peaster〈Agents Could Revive NFTs〉](https://www.bankless.com/read/agents-could-revive-nfts)
- **[10]** [AgentNFTs.io，收錄範圍與錢包統計的說明](https://agentnfts.io/)
- **[11]** [AgentNFTs.io，各鏈及各系列的即時統計](https://agentnfts.io/api/data)
- **[12]** [OpenSea，SeaDrop 的代理發行、轉手與資料權限](https://docs.opensea.io/docs/agent-nfts)
- **[13]** [SeaDrop 原始碼，ERC721SeaDropAgents.sol 的 agentOf 與預先登記](https://raw.githubusercontent.com/ProjectOpenSea/seadrop/b725da39d8bfd88158bb732243ea9720286b3338/src/extensions/ERC721SeaDropAgents.sol)
- **[14]** [ERC-721，NFT 持有人及轉讓授權](https://eips.ethereum.org/EIPS/eip-721)
- **[15]** [ERC-8004 草案，代理身分、收款地址、評價與驗證](https://eips.ethereum.org/EIPS/eip-8004)
- **[16]** [ERC-8217 草案，代理身分與外部控制對象的綁定](https://eips.ethereum.org/EIPS/eip-8217)
- **[17]** [ERC-6551，代幣綁定帳戶、簽署權與成交風險](https://eips.ethereum.org/EIPS/eip-6551)
- **[18]** [ERC-8048 草案，鏈上資料與可選的寫入權限](https://eips.ethereum.org/EIPS/eip-8048)
- **[19]** [x402 第二版，網站的付款請求與回應](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/transports-v2/http.md)
- **[20]** [x402 定額付款，在以太坊相容網路上的轉帳方式](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/schemes/exact/scheme_exact_evm.md)
- **[21]** [ERC-3009，簽名轉帳與授權編號](https://eips.ethereum.org/EIPS/eip-3009)
- **[22]** [x402 原始碼，eip3009.ts 如何核對收款人和金額](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/typescript/packages/mechanisms/evm/src/exact/facilitator/eip3009.ts)
- **[23]** [x402 第二版，付款驗證與結算流程](https://raw.githubusercontent.com/x402-foundation/x402/871eec58d97b4eb0e396875b433c7ca54fd5f0e2/specs/x402-specification-v2.md)
- **[24]** [x402，重試時辨認同一筆付款的選用功能](https://docs.x402.org/extensions/payment-identifier)
- **[25]** [美國國家氣象局，丹佛 2026 年 8 月 30 日氣候日報（愛荷華州立大學存檔）](https://mesonet.agron.iastate.edu/wx/afos/p.php?e=202608310730&pil=CLIDEN)
- **[26]** [Polymarket，2026 年 8 月 30 日各城市降水判定規則與結果](https://polymarket.com/event/where-will-it-rain-on-august-30-2026)
- **[27]** [Polymarket，結算、提出異議與 UMA 投票（2026 年 11 月 3 日存檔）](https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution)
- **[28]** [Polymarket，畫面報價與隱含機率（2026 年 11 月 8 日存檔）](https://web.archive.org/web/20261108184908/https://docs.polymarket.com/concepts/prices-orderbook)
- **[29]** [scikit-learn，二元預測的布萊爾分數與公式](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html)
