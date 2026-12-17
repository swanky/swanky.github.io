---
title: "三筆紀錄的收款地址一字不差，AI 怎麼還把訂金匯錯人？"
seo_title: "Agent NFT 換主人，訂金匯給誰？從 ERC-8004、x402 到預測市場的判定規則"
date: 2026-12-17
published: true
categories: [technical]
tags: [web3, nft, ai-agent, erc-8004, erc-8217, erc-6551, x402, polymarket]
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
description: "AI 名冊、報價和付款授權上的地址一字不差，訂金卻進了前任的錢包。試著替機器狐七號交接，再從丹佛的降水紀錄看懂「下雨就退訂金」漏了什麼。"
keywords: Agent NFT, AI 代理, ERC-8004, ERC-8217, ERC-6551, ERC-8048, OpenSea, SeaDrop, AgentNFTs.io, x402, 預測市場, Polymarket, 收款地址, 史旺基
extra_css: |
  .post-content .agent-check { margin: 1.5em 0; padding: 1em 1.2em; border-left: 4px solid var(--c-gold); background: var(--c-paper-2); }
  .agent-check summary { cursor: pointer; font-weight: 700; }
  .agent-check p:last-child { margin-bottom: 0; }
  .post-content .agent-check code { white-space: normal; overflow-wrap: anywhere; }
  .agent-illustration .agent-wide { display: block; }
  .agent-illustration .agent-tall { display: none; }
  .post-content .agent-illustration img { display: block; width: 100%; height: auto; }
  @media (max-width: 680px) {
    .agent-illustration .agent-wide { display: none; }
    .agent-illustration .agent-tall { display: block; }
    .back-to-top { display: none !important; }
  }
  .post-content .agent-counts { display: table; font-variant-numeric: tabular-nums; }
  .post-content .agent-counts :is(th, td) { padding: .65rem .5rem; vertical-align: middle; }
  .post-content .agent-counts :is(th, td):not(:first-child) { text-align: right; }
  .post-content .agent-counts th { font-size: .875rem; letter-spacing: 0; }
  .post-content .fox-bill { margin: 1.5em 0; border-radius: 14px; overflow: hidden; border: 1px solid #d8d2c6; background: #fff; color: var(--c-ink); }
  .fox-bill .fox-head { background: #172c43; color: #fff; padding: 1rem 1.2rem; }
  .fox-bill .fox-head span { display: block; font-size: .9rem; color: #ffda7d; font-weight: 700; letter-spacing: .04em; }
  .fox-bill .fox-head b { display: block; font-size: 1.18rem; }
  .fox-bill .fox-body { padding: 1rem 1.2rem 1.2rem; }
  .fox-bill .fox-switches { display: flex; flex-wrap: wrap; gap: .5rem; margin: 0 0 .8rem; }
  .fox-bill .fox-switches[hidden] { display: none; }
  .fox-bill label { display: flex; gap: .6em; align-items: center; padding: .55rem .85rem; margin: 0; border: 1px solid #b9ad96; border-radius: 7px; min-height: 46px; cursor: pointer; font-weight: 600; font-size: 1rem; }
  .fox-bill label:has(:checked) { background: #fff5d9; border-color: var(--c-gold-deep); }
  .fox-bill label:focus-within { outline: 3px solid #35608d; outline-offset: 2px; }
  .fox-bill input { margin: 0; width: 1.15rem; height: 1.15rem; accent-color: #172c43; }
  .fox-bill .fox-line { display: flex; justify-content: space-between; align-items: baseline; gap: .25rem; padding: .55rem 0; border-bottom: 1px dashed #d8d2c6; font-size: 1rem; }
  .fox-bill .fox-line b { white-space: nowrap; }
  .fox-bill .fox-line small { color: var(--c-muted); margin-left: .5em; }
  .fox-bill .fox-answer { margin-top: 1em; padding: .8em 1em; background: #fff2e7; border-left: 4px solid #b35320; font-size: 1rem; }
  .fox-bill .fox-answer[data-match="yes"] { background: #e7f4f1; border-color: #18654d; }
  .fox-bill .fox-answer b { display: block; margin-bottom: .15em; }
  @media (max-width: 480px) {
    .fox-bill .fox-body, .fox-bill .fox-head { padding: .85rem; }
    .fox-bill .fox-line small { display: block; margin: 0; }
    .fox-bill .fox-switches { display: grid; }
  }
---

假設你剛買下「七號」，一隻會替攝影工作室接案的人工智慧（AI）機器狐。牠換了主人，第一筆外拍訂金卻進了上一間工作室的錢包。

客人把付款紀錄傳來。你調出七號的登記資料和那張報價單，跟客人的 AI 簽下的轉帳授權排在一起看。三個收款地址，一個字都沒差。

**「這三個地址，有哪一個是跟新工作室問來的？」**

一個也沒有。網站抄名冊，客人的 AI 又抄網站。你把同一個舊地址核對了三遍。

七號是我假想的角色。牠有一張可以轉讓、編了號的數位收藏證書，叫 NFT（Non-Fungible Token，非同質化代幣）。把證書跟 AI 代理的身分綁在一起，就是這篇要談的 Agent NFT。七號遇到的交接問題，在 NFT 交易平台 OpenSea 的文件裡就找得到。[[2]](https://eips.ethereum.org/EIPS/eip-8217)[[4]](https://docs.opensea.io/docs/agent-nfts)

這張訂單還有個麻煩。客人問「週六在戶外拍全家福，下雨就退訂金，好嗎？」

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>先看轉手的是哪一枚 NFT。</strong>直接轉讓代理身分，ERC-8004 草案要求清空收款欄。照 OpenSea 的 SeaDrop 做法轉讓綁定的角色，原地址會留下來。</li>
    <li><strong>讓 AI 付錢前，用另一個管道確認收款人。</strong>把報價和轉帳授權逐字比對，抓得出抄錯，抓不到兩邊都沿用舊帳號。</li>
    <li><strong>「下雨就退款」還少一個約定。</strong>丹佛有一天記到微量降水，預測市場照規則判了「否」。你願意用同一條規則退外拍訂金嗎？</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="本文大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part">
      <span class="article-toc-part-title">七號的第一筆外拍訂金</span>
      <ol class="article-toc-items">
        <li><a href="#transfer">為什麼有時清空收款地址，有時原封不動？</a></li>
        <li><a href="#payment">三個地址都一樣，客人的 AI 就能簽嗎？</a></li>
        <li><a href="#rain">氣象站記到微量降水，為什麼市場判「否」？</a></li>
      </ol>
    </li>
    <li class="article-toc-part">
      <span class="article-toc-part-title">接手七號，還得接手什麼？</span>
      <ol class="article-toc-items">
        <li><a href="#roles">從角色找到代理，再查誰能動用錢包</a></li>
        <li><a href="#authority">換得了收款地址，改得了客服網址嗎？</a></li>
        <li><a href="#awake">「醒來」的 27,418 筆，該拿哪個數字當分母？</a></li>
        <li><a href="#handover">交接時，請七號再報一次價</a></li>
        <li><a href="#sources">參考資料</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 為什麼有時清空收款地址，有時原封不動？ {#transfer}

[九月寫到 AI 代理的身分]({% post_url 2026-09-25-nft-new-uses-market-reality %}#agents)時，我提過以太坊的 ERC-8004 草案有一條規定，代理轉手，原來的收款地址就會清空。可是翻開 NFT 交易平台 OpenSea 的發行工具 SeaDrop 文件，買家卻得自己重設收款地址。[[3]](https://eips.ethereum.org/EIPS/eip-8004)[[4]](https://docs.opensea.io/docs/agent-nfts)

兩份文件說的「轉手」，差了一枚 NFT。

**第一種，直接轉讓代理的身分證。** ERC-8004 用一枚有獨立編號的 NFT 登記代理身分。這枚 NFT 遵循的規格叫 ERC-721。假設原工作室把這枚身分 NFT 轉給你，登記簿會清空收款欄（`agentWallet`），等你重新驗證收款地址。清掉的是地址這一欄，錢包裡的錢不會跟著轉走。[[3]](https://eips.ethereum.org/EIPS/eip-8004)

**第二種，轉讓七號的角色 NFT。** 假設七號原本就是一套收藏品裡的第 7 號，後來才配上一個 AI 代理。用 ERC-8217 草案的做法，可以把代理身分綁到第 7 號。角色持有人能管理代理。能改哪些設定，則由鏈上的程式（智慧合約）決定。七號的主人換了，代理身分在登記簿上的持有人卻沒換，於是也沒觸發清空收款欄的規則。[[2]](https://eips.ethereum.org/EIPS/eip-8217)

<figure class="agent-illustration">
  <a href="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/transfer.svg' | relative_url }}" class="portfolio-lightbox agent-wide" data-gallery="agent-nft-handover" data-type="image">
    <img src="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/transfer.svg' | relative_url }}" width="1200" height="532" alt="轉讓代理身分會清空收款地址，SeaDrop 的角色轉手則會保留原地址。">
  </a>
  <a href="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/transfer-mobile.svg' | relative_url }}" class="portfolio-lightbox agent-tall" data-gallery="agent-nft-handover-mobile" data-type="image">
    <img src="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/transfer-mobile.svg' | relative_url }}" width="400" height="580" alt="轉讓代理身分會清空收款地址，SeaDrop 的角色轉手則會保留原地址。">
  </a>
  <figcaption>先看轉手的是哪一枚，再看收款欄。自製示意圖，依據<a href="https://eips.ethereum.org/EIPS/eip-8217">[2]</a><a href="https://eips.ethereum.org/EIPS/eip-8004">[3]</a><a href="https://docs.opensea.io/docs/agent-nfts">[4]</a>（2026 年 12 月 17 日查核）。點圖可放大。</figcaption>
</figure>

SeaDrop 採用第二種做法。回到開頭的例子，你已經能改設定了。可是在你動手之前，七號的收款欄仍可能填著上一間工作室的地址。連指向代理介紹和服務位置的資料連結（`agentURI`）也會保留。OpenSea 建議買家把兩項都重新設定。[[4]](https://docs.opensea.io/docs/agent-nfts)[[3]](https://eips.ethereum.org/EIPS/eip-8004)

## 三個地址都一樣，客人的 AI 就能簽嗎？ {#payment}

七號替工作室接單，客人的 AI 負責付款。我們替兩邊選一套叫 x402 的付款協議，讓網站開價，客人的程式照報價準備轉帳。至於網站去哪裡抄地址、多久更新一次，得看工作室怎麼設計。[[12]](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/transports-v2/http.md)[[13]](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/schemes/exact/scheme_exact_evm.md)

把時間倒回付款前。這次，客人先打了簽約時留的電話，跟新工作室確認這張訂單的訂金要**直接匯到新工作室的地址 B**。兩家工作室各用自己的錢包，舊地址 A 仍由賣家控制。網站一開始把名冊抄進自己的報價系統，之後得另外更新。客人的 AI 則照網站報價填收款人。

先勾「更新代理名冊」，看最後一欄，誰會收到錢？再把網站報價也更新。這張模擬單只用 A、B 代替地址，不會連錢包。

<div class="fox-bill" id="fox-bill" role="group" aria-label="七號的收款交接模擬">
  <div class="fox-head">
    <span>七號攝影工作室　／　模擬訂單 007</span>
    <b>訂單約定由新工作室 B 直接收款</b>
  </div>
  <div class="fox-body">
    <div class="fox-switches" hidden>
      <label><input type="checkbox" id="fox-registry">更新代理名冊</label>
      <label><input type="checkbox" id="fox-quote">更新網站報價</label>
    </div>
    <div class="fox-line"><span>代理名冊<small>agentWallet</small></span><b id="fox-agent">A 舊工作室</b></div>
    <div class="fox-line"><span>網站報價<small>payTo</small></span><b id="fox-due">A 舊工作室</b></div>
    <div class="fox-line"><span>買方準備簽給誰<small>to</small></span><b id="fox-to">A 舊工作室</b></div>
    <div class="fox-answer" role="status" aria-atomic="true"><b>三欄全對得上，收款人卻錯了。</b><span>網站沿用名冊裡的舊地址，買方又照抄報價。訂單指定的 B，一次也沒出現。</span></div>
  </div>
</div>
<script>
(function () {
  const bill = document.getElementById('fox-bill');
  const find = selector => bill.querySelector(selector);
  const registry = find('#fox-registry');
  const quote = find('#fox-quote');
  const answer = find('.fox-answer');
  const start = [answer.querySelector('b').textContent, answer.querySelector('span').textContent];
  const cases = [
    start,
    ['名冊改好了，舊報價還能把錢送去 A。', '網站留著舊地址。買方照報價填，後兩欄依舊相符。先停下來，請工作室重開報價。'],
    ['報價指向 B，名冊還留著 A。', '這張報價符合訂單。直接查名冊的下一位客人仍可能付錯，先找出兩邊不同步的原因。'],
    ['三欄都符合訂單指定的 B。', '收款地址這一關通過了。還要核對付款權限、幣別和金額。這裡沒有簽名，也沒有轉帳。']
  ];
  function update() {
    const index = Number(registry.checked) + 2 * Number(quote.checked);
    find('#fox-agent').textContent = registry.checked ? 'B 新工作室' : 'A 舊工作室';
    find('#fox-due').textContent = find('#fox-to').textContent = quote.checked ? 'B 新工作室' : 'A 舊工作室';
    answer.dataset.match = index === 3 ? 'yes' : 'no';
    answer.querySelector('b').textContent = cases[index][0];
    answer.querySelector('span').textContent = cases[index][1];
  }
  bill.addEventListener('change', update);
  find('.fox-switches').hidden = false;
  update();
})();
</script>

我會把「收款地址跟誰確認的」寫進付款紀錄。如果連訂單上的 B 都是七號自己填的，對第四遍也沒用。假如工作室請平台代收，就要另查工作室授權哪個平台、用哪個地址代收。看見不同就先停下來問，光憑地址不同還不能判定有詐。

<details class="agent-check" markdown="1">
<summary>拆開一筆 x402 付款，看程式究竟核對了哪兩欄</summary>

[上一篇寫 x402]({% post_url 2026-11-28-x402-agent-commerce-field-guide %}#x402)，我用買一份資料當例子。這次假設客人在能執行以太坊合約的網路上，用支援 ERC-3009 簽名轉帳的代幣付訂金，例如穩定幣 USDC。協議選 x402 第二版的定額付款（`exact`）。[[12]](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/transports-v2/http.md)[[13]](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/schemes/exact/scheme_exact_evm.md)

**網站開價。** 客人的程式請求預約，網站先回覆 HTTP 402，表示需要付款。回覆的 `PAYMENT-REQUIRED` 列出可接受的付款方案（`accepts`）。這裡選一個直接寫出收款地址 `payTo` 的方案，連同網路、代幣合約與金額一起核對。[[12]](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/transports-v2/http.md)[[13]](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/schemes/exact/scheme_exact_evm.md)

**買方簽名。** 客人的錢包簽一份轉帳授權，再由程式透過 `PAYMENT-SIGNATURE` 送回。這份授權寫了付款人 `from`、收款人 `to`、金額 `value`、有效時段 `validAfter` 和 `validBefore`，以及避免同一份授權重用的編號 `nonce`。簽名也綁定網路和代幣合約。裡面沒有「週六全家福」或「下雨退訂金」這兩欄。[[12]](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/transports-v2/http.md)[[13]](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/schemes/exact/scheme_exact_evm.md)[[14]](https://eips.ethereum.org/EIPS/eip-3009)

**代辦轉帳的程式驗證。** 打開[這段原始碼](https://raw.githubusercontent.com/x402-foundation/x402/main/typescript/packages/mechanisms/evm/src/exact/facilitator/eip3009.ts)，搜尋 `requirements.payTo`。程式會比對報價的 `payTo` 和授權的 `authorization.to`，也核對金額。兩欄都寫 A，就過得了這一項。程式從哪裡知道新工作室指定 B？得由買方在簽名前另查訂單。[[15]](https://raw.githubusercontent.com/x402-foundation/x402/main/typescript/packages/mechanisms/evm/src/exact/facilitator/eip3009.ts)

七號選的是先驗證、後結算的流程。驗證（`/verify`）通過，還得看實際送出轉帳的結算結果（`/settle`）。我會另外留一個訂單編號，把報價、付款紀錄和工作室的訂位回覆串起來。畫面逾時就先查原訂單。如果第一筆已經付了，又換個授權編號（`nonce`）重簽，可能把同一場外拍付兩次。[[16]](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/x402-specification-v2.md)[[14]](https://eips.ethereum.org/EIPS/eip-3009)

</details>

還有一種情況，地址填得對，金額也在預算內，我仍會擋下來。客人只說「幫我問週六的檔期」，七號卻回了一張訂金報價。**就算週六有空，誰說要訂了？** 我會把「可花錢查資料」和「可付訂金」分開授權。

## 氣象站記到微量降水，為什麼市場判「否」？ {#rain}

假設兩邊都同意付訂金，錢也到了 B。拍攝當天，雨點落在鏡頭上。攝影師收起相機，客人打開手機，等七號退款。

七號要看哪一筆紀錄？

試著判一題真的。2026 年 8 月 30 日，丹佛有沒有下雨？美國國家氣象局的[丹佛日報](https://mesonet.agron.iastate.edu/wx/afos/p.php?e=202608310730&pil=CLIDEN)裡，找到降水量（`PRECIPITATION (IN)`），看昨天（`YESTERDAY`）那一列，觀測值只有一個字母 **T**。報告最底下有解釋，T 代表微量。[[17]](https://mesonet.agron.iastate.edu/wx/afos/p.php?e=202608310730&pil=CLIDEN)

在預測市場 Polymarket，大家可以買賣「會」和「不會」這兩種結果。事前的價格反映市場估的機率，事後按題目規則判定哪邊贏。[[20]](https://docs.polymarket.com/concepts/prices-orderbook)[[19]](https://docs.polymarket.com/concepts/resolution)

打開[丹佛這一題](https://polymarket.com/event/where-will-it-rain-on-august-30-2026)，結果是 **No**。[[18]](https://polymarket.com/event/where-will-it-rain-on-august-30-2026)

題目只寫「會下雨嗎」。翻開規則，要看的是指定測站 **KDEN** 在當地標準時間午夜到次日午夜，整天的降水量換算成液態水，有沒有達到 **0.01 英吋**。各種降水都算，微量不算。[[18]](https://polymarket.com/event/where-will-it-rain-on-august-30-2026)

七號該照著這個 No 拒絕退款嗎？請你選一句寫進外拍合約。假設外拍當天指定測站也只記了 T，雙方都在現場簽字確認因雨停拍。

- **「指定測站當日降水量達 0.01 英吋，全額退訂金。」** 依這一條，客人拿不到退款。
- **「雙方確認因雨停拍，全額退訂金。」** 依這一條，同一場外拍就該退。

如果是我接這場全家福，我會選第二條。客人一家好不容易湊齊，測站那天累積多少雨，和他們有沒有拍到照片，差得有點遠。代價是雙方意見不同時，七號得把紀錄交給人處理。我會在接單前寫明由誰複核、多久回覆。

<details class="agent-check" markdown="1">
<summary>八成把握會下雨，和最後怎麼判，有什麼關係？</summary>

假設畫面上「會」標價 0.80 美元，換算成市場估的機率是八成。一般顯示最高買價和最低賣價的中點，兩者差距超過 0.10 美元才改用最近一次成交價。這裡的八成是教學假設，並非丹佛當天的行情。[[20]](https://docs.polymarket.com/concepts/prices-orderbook)

結果是 No，記為 0。用衡量機率預測誤差的布萊爾分數（Brier score）來算，這題得（0.8 − 0）² ＝ 0.64 分。到[我用台灣選舉檢驗預測市場的算分工具]({% post_url 2026-11-29-taiwan-election-polymarket-scorecard %}#pm-calc)把八成拉到五成，「沒發生」那一欄會降到 0.25。分數越低，誤差越小。單憑一題評不出長期準度。

你改了預測，丹佛日報上的 T 動都沒動。

查日報還得注意版本。這一題規定，隔天美東時間下午兩點前若有多版日報，採截止前的最後一版。到時仍沒有數值，也判 No。我查到的這份日報和結果相符，沒辦法只憑結果倒推出結算時用的是哪一版。[[17]](https://mesonet.agron.iastate.edu/wx/afos/p.php?e=202608310730&pil=CLIDEN)[[18]](https://polymarket.com/event/where-will-it-rain-on-august-30-2026)

事後，還得有人把鏈外的觀測紀錄，按題目規則判成鏈上的結果。以 Polymarket 採用 UMA 預言機的市場為例，這套機制讓人先提出結果，其他人有兩小時可以提出異議。若有人挑戰，就再提一次。第二次也有爭議，才交由 UMA 代幣持有人投票。這是平台公布的流程，不能據此推斷丹佛這題曾經走到投票。[[19]](https://docs.polymarket.com/concepts/resolution)

</details>

## 從角色找到代理，再查誰能動用錢包 {#roles}

假如七號答應退款，工作室把錢收進 B，牠就能從 B 把錢退給客人嗎？Bankless 提到三份以太坊規格，分別管身分、綁定和帳戶。問到誰能把錢轉出去，我會分開查。[[1]](https://www.bankless.com/read/agents-could-revive-nfts)

<figure class="agent-illustration">
  <a href="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/roles.svg' | relative_url }}" class="portfolio-lightbox agent-wide" data-gallery="agent-nft-handover" data-type="image">
    <img src="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/roles.svg' | relative_url }}" width="1200" height="552" alt="身分登記讓人找到代理，綁定記錄對應的角色，選用的合約帳戶可持有資產。">
  </a>
  <a href="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/roles-mobile.svg' | relative_url }}" class="portfolio-lightbox agent-tall" data-gallery="agent-nft-handover-mobile" data-type="image">
    <img src="{{ '/assets/img/technical/agent-nfts-identity-wallet-binding/roles-mobile.svg' | relative_url }}" width="400" height="532" alt="身分登記讓人找到代理，綁定記錄對應的角色，選用的合約帳戶可持有資產。">
  </a>
  <figcaption>替七號登記身分、綁定角色，還可以另外配一個合約帳戶。自製示意圖，依據<a href="https://eips.ethereum.org/EIPS/eip-8217">[2]</a><a href="https://eips.ethereum.org/EIPS/eip-8004">[3]</a><a href="https://eips.ethereum.org/EIPS/eip-6551">[5]</a>（2026 年 12 月 17 日查核）。點圖可放大。</figcaption>
</figure>

七號可以把工作室平常用的錢包地址報給客人。這跟你把銀行帳號印在報價單上一樣，拿到報價單的人可以匯錢給你，手上可沒有你的提款卡。

更改收款地址時，ERC-8004 要求提出證明，確認有人能代表新錢包簽名。即使通過驗證，你也沒拿到舊錢包的使用權。[[3]](https://eips.ethereum.org/EIPS/eip-8004)

如果想讓七號自己持有資產，可以替角色配一個由程式管理的帳戶。ERC-6551 把這種帳戶叫做「代幣綁定帳戶」。同一枚 NFT 可以對應好幾個帳戶，誰能從哪一個帳戶把錢轉走，要看各自的程式怎麼寫。看到收款欄有地址，還判斷不出對方有沒有用這套做法。[[5]](https://eips.ethereum.org/EIPS/eip-6551)

<details class="agent-check" markdown="1">
<summary>知道角色編號，怎麼核對它綁的是哪個代理？</summary>

假設發行方說七號綁的是 42 號代理。這兩個編號是舉例，分別由角色合約和代理登記簿編排，得先確認用哪條鏈、哪份合約。[[3]](https://eips.ethereum.org/EIPS/eip-8004)[[2]](https://eips.ethereum.org/EIPS/eip-8217)

從角色端查，SeaDrop 合約的 `agentOf(7)` 會回報發行方有沒有透過這份合約預先登記，以及相應的代理編號。**查不到還不能作結論。** 如果是收藏者拿到角色後自己向綁定合約登記，這個函式就查不到。SeaDrop 在這段程式的註解裡特別寫了這個例外。[[6]](https://raw.githubusercontent.com/ProjectOpenSea/seadrop/main/src/extensions/ERC721SeaDropAgents.sol)

反過來查 42 號代理。先在代理登記簿讀取 `agent-binding`，拿到綁定合約地址。若用 SeaDrop，先選對區塊鏈，核對這個地址是否符合 OpenSea 文件的對照表。確認後，向那份綁定合約查 `bindingOf(42)`，核對回傳的代幣規格、合約地址與編號。這裡應該看到 ERC-721、七號所屬系列的合約地址，以及 7。別的系列也可以有第 7 號。[[2]](https://eips.ethereum.org/EIPS/eip-8217)[[4]](https://docs.opensea.io/docs/agent-nfts)

核對綁定對象後，再用 `getAgentWallet(42)` 讀出登記的收款地址，跟工作室確認的地址逐字比對。[[3]](https://eips.ethereum.org/EIPS/eip-8004)

</details>

## 換得了收款地址，改得了客服網址嗎？ {#authority}

即使改對收款地址，七號還是可能照著舊網址，把詢價送回上一間工作室。如果你買的是這隻狐狸替你接案的能力，這個網址跟收款地址一樣要緊。

SeaDrop 還能用 ERC-8048 草案的方式，把角色背景、對話服務網址等資料逐項寫在鏈上。**預設只有發行合約的擁有人能寫這些資料。** 買家能改代理身分上的資料連結，未必能改角色合約裡另存的網址。先問清楚客服程式實際讀哪一份。[[4]](https://docs.opensea.io/docs/agent-nfts)[[7]](https://eips.ethereum.org/EIPS/eip-8048)

我能理解品牌為什麼想保留部分權限。假如每隻狐狸都得遵守同一套角色設定，我也會想讓品牌統一維護。可是，若連詢價要送到哪一家店都得等品牌幫忙改，這項服務就得連同處理時間一起談。

<details class="agent-check" markdown="1">
<summary>給技術團隊核對的兩種權限</summary>

**誰能改角色資料？** 在 SeaDrop 查 `tokenMetadataAuthority()`。若它指定了地址，所有寫入都得經過那個地址。若回傳零地址，代表沒指定，接著查 `collectionAuthoritySettings()`。其中 `holderCanWrite` 決定持有人能否寫自己的角色，`ownerCannotWrite` 決定合約擁有人是否被禁止寫入。兩項預設都關閉。還要看 `authorityLocked`，在沒有指定寫入地址的情況下，這一項一旦開啟，連合約擁有人都不能再調整這些設定。[[4]](https://docs.opensea.io/docs/agent-nfts)

**誰能換掉管理規則？** ERC-8217 要求綁定合約地址和已記錄的綁定對象保持不變，至於誰有權做什麼，交由綁定合約決定。依 OpenSea 文件，Ethereum 和 Base 上負責綁定的合約可以升級，升級權交給 Safe 多重簽署錢包，四位簽署者至少要有三位同意。地址沒換，背後的程式仍可能更新。這是平台公布的管理方式，我沒有另查鏈上當下的簽署人。[[2]](https://eips.ethereum.org/EIPS/eip-8217)[[4]](https://docs.opensea.io/docs/agent-nfts)

</details>

## 「醒來」的 27,418 筆，該拿哪個數字當分母？ {#awake}

Bankless 作者 William M. Peaster 在〈Agents Could Revive NFTs〉裡提出一個猜想，讓收藏角色替人做事，也許能讓 NFT 市場再熱起來。[[1]](https://www.bankless.com/read/agents-could-revive-nfts)

他舉的例子裡，我最感興趣的是 Normies。照專案自己的說明，收藏者可以選擇把像素小人「喚醒」，讓它有名字和個性。將來賣掉小人，連同改過的像素和代理身分一起交給買家。[[1]](https://www.bankless.com/read/agents-could-revive-nfts)[[11]](https://www.normies.art/start)

如果我買回來的是七號，我想知道賣家停掉服務之後，老客人還能不能找牠接案。要從整個市場的數字裡找線索，先猜一題。**假如一隻狐狸都還沒賣出去，名冊上能有幾隻代理？**

照 OpenSea 文件裡的例子，發行人可以在角色正式發行前，先替第 1 號到第 50 號登記代理。名冊裡已經有 50 筆，這時候連第一位買家都還不需要出現。[[4]](https://docs.opensea.io/docs/agent-nfts)[[6]](https://raw.githubusercontent.com/ProjectOpenSea/seadrop/main/src/extensions/ERC721SeaDropAgents.sol)

所以，看到 AgentNFTs.io 把登記成代理的 NFT 稱為「醒來」，我會先看它怎麼數。這個網站只收錄透過 ERC-8217 登記的代理。以下取自同一份公開資料，更新時間是 **2026 年 12 月 17 日上午 6 點 53 分（台灣時間）**。[[8]](https://agentnfts.io/)[[9]](https://agentnfts.io/api/data)

網站把 19,792 筆歸在專案方，7,550 筆歸在持有人。兩者加起來比總數 27,418 少了 76 筆。把明細裡分類空白的系列逐筆加總，剛好補上這 76 筆。[[9]](https://agentnfts.io/api/data)

接著有個小陷阱。首頁在總數旁邊列了「已設錢包」，這次是 188 筆。拿 188 除以 27,418，可以嗎？[[8]](https://agentnfts.io/)[[9]](https://agentnfts.io/api/data)

<table class="agent-counts" aria-label="各條鏈的代理登記數與已設錢包筆數">
  <thead><tr><th scope="col">區塊鏈</th><th scope="col">登記筆數</th><th scope="col">已設錢包</th></tr></thead>
  <tbody>
    <tr><td>Ethereum</td><td>16,221</td><td>171</td></tr>
    <tr><td>Base</td><td>8,807</td><td>17</td></tr>
    <tr><td>Robinhood Chain</td><td>2,390</td><td>未統計</td></tr>
  </tbody>
</table>

我把各系列的錢包數按區塊鏈加總，171 加 17，剛好就是首頁的 188。Robinhood Chain 的 26 列錢包欄位全部空白，網站也明列錢包統計只涵蓋前兩條鏈。**沒統計的那一列，不能當成零。**[[8]](https://agentnfts.io/)[[9]](https://agentnfts.io/api/data)

所以分母得扣掉 Robinhood Chain。用同樣兩條鏈來算，分母是 16,221 加 8,807，共 25,028 筆。**188 ÷ 25,028 ≈ 0.75%**。[[9]](https://agentnfts.io/api/data)

有了這個比例，還是看不出多少代理在工作。七號可以整天替你查檔期，收款全由工作室處理。反過來，替七號設好錢包，也可能一個客人都沒來過。

也別把其餘的登記當成「收款欄空白」。ERC-8004 的收款欄一開始會填入身分持有人的地址。網站只說它統計有多少代理設好了自己的錢包，沒說怎麼判定，也沒指明是不是 ERC-6551 帳戶。[[3]](https://eips.ethereum.org/EIPS/eip-8004)[[8]](https://agentnfts.io/)

<details class="agent-check" markdown="1">
<summary>怎麼重算這張表，核對「醒來」的是哪些系列？</summary>

打開[網站的即時統計](https://agentnfts.io/api/data)，先記下更新時間 `updated`。在 `totals` 裡，`agents` 是總登記數，`wallets` 是錢包數，`walletChains` 列出錢包統計涵蓋的鏈。從 `chains` 取出相應的登記數再相加。這次 Ethereum 對應 `mainnet`，Base 對應 `base`。下次打開，數字可能已經變了。[[9]](https://agentnfts.io/api/data)

再看 `rows`。先按 `chain` 分組，各組加總 `wallets`。若整組都是空值，保留「未統計」。要看網站怎麼區分專案方和持有人，改依每個系列的 `mode` 分組，把各組的 `agents` 加總。這次 Compas 的 10,000 筆和 Loopers 的 7,777 筆都歸在專案方，Normies 的 3,037 筆歸在持有人。這是網站給**整個系列**的分類。我沒有逐筆查誰送出登記，也不能把 3,037 筆解讀成 3,037 位不同的收藏者。[[9]](https://agentnfts.io/api/data)

</details>

## 交接時，請七號再報一次價 {#handover}

怎麼判斷七號替這張 NFT 增加了多少價值？我會先看換了主人以後，還有多少老客人願意把第二筆訂金交給同一隻狐狸。真要接手，我會先在測試環境請賣家陪我走一遍。只用虛構詢價，不匯款，也不帶進真實客戶資料。

1. **先留一張舊報價。** 從客人平常會用的入口問「週六下午想拍一組形象照，還有空嗎？訂金付到哪裡？」記下七號查了哪份行事曆、詢價送到哪一間工作室、回覆裡列了哪個地址。
2. **交接後再問一次。** 在新工作室的測試行事曆把週六下午排滿，舊的保留空檔。核對新的收款地址和服務網址後，從原來的入口重問。若七號還說有空，就算收款地址已改對，也得查牠讀了誰的行事曆。再換一個有空的時段，確認報價和收款資訊。
3. **留一張故意沒更新的報價。** 名冊填 B，報價留 A。看客人的 AI 能不能在簽名前攔下它。換回正確報價，再拿「測站記微量、雙方確認停拍」考七號，看牠能不能找出雙方簽的那一條，交給有權退款的人。
4. **讓舊工作室退出。** 撤掉舊帳號對測試行事曆和客服後台的存取權，確認舊帳號不能改資料，新團隊還能回覆。

鏈上的舊授權也要分開看。假如舊工作室先前授權某個平台轉走七號，按 ERC-721，這一枚的授權會在轉讓時清除。但如果它授權平台管理自己在這個系列持有的全部 NFT，賣掉七號也不會撤回這項授權。舊工作室得另外檢查，免得其他狐狸還留著用不到的授權。[[10]](https://eips.ethereum.org/EIPS/eip-721)

最後我會問，七號每答一次，誰付模型費用？如果由品牌代管，服務到期怎麼續？如果改由新工作室付，原團隊停止付費以後，七號還能不能把同一張報價送出來？

驗收那天，我會特地留下那張寫著 A 的舊報價。新工作室的第一個客人如果剛好拿到它，我希望他的 AI 先回他一句話。

**「這張報價的收款人跟你簽的訂單不同。我還沒付錢。」**

## 參考資料 {#sources}

資料與規格查核於 2026 年 12 月 17 日。七號是用來說明交接的假設案例。丹佛的日報及市場結果可以各自查閱。外拍條款和付款串接為教學設計，沒有連接錢包、實際簽名或轉帳。

- **[1]** [Bankless，William M. Peaster〈Agents Could Revive NFTs〉](https://www.bankless.com/read/agents-could-revive-nfts)
- **[2]** [ERC-8217 草案〈Agent NFT Identity Bindings〉](https://eips.ethereum.org/EIPS/eip-8217)
- **[3]** [ERC-8004 草案〈Trustless Agents〉](https://eips.ethereum.org/EIPS/eip-8004)
- **[4]** [OpenSea《Agent NFTs》發行與轉手設定](https://docs.opensea.io/docs/agent-nfts)
- **[5]** [ERC-6551〈Non-fungible Token Bound Accounts〉](https://eips.ethereum.org/EIPS/eip-6551)
- **[6]** [OpenSea 的 SeaDrop 代理註冊合約原始碼](https://raw.githubusercontent.com/ProjectOpenSea/seadrop/main/src/extensions/ERC721SeaDropAgents.sol)
- **[7]** [ERC-8048 草案〈Onchain Metadata for Token Registries〉](https://eips.ethereum.org/EIPS/eip-8048)
- **[8]** [AgentNFTs.io 收錄範圍與錢包欄位說明](https://agentnfts.io/)
- **[9]** [AgentNFTs.io 即時統計與各系列明細](https://agentnfts.io/api/data)
- **[10]** [ERC-721〈Non-Fungible Token Standard〉](https://eips.ethereum.org/EIPS/eip-721)
- **[11]** [Normies 的角色轉手與喚醒說明](https://www.normies.art/start)
- **[12]** [x402 第二版的網站付款流程與傳送欄位](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/transports-v2/http.md)
- **[13]** [x402 在以太坊相容網路上的定額付款規格](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/schemes/exact/scheme_exact_evm.md)
- **[14]** [ERC-3009〈Transfer With Authorization〉](https://eips.ethereum.org/EIPS/eip-3009)
- **[15]** [x402 以 ERC-3009 核對收款地址與金額的程式碼](https://raw.githubusercontent.com/x402-foundation/x402/main/typescript/packages/mechanisms/evm/src/exact/facilitator/eip3009.ts)
- **[16]** [x402 第二版規格的驗證與結算流程](https://raw.githubusercontent.com/x402-foundation/x402/main/specs/x402-specification-v2.md)
- **[17]** [美國國家氣象局丹佛 8 月 30 日日報，愛荷華州立大學存檔](https://mesonet.agron.iastate.edu/wx/afos/p.php?e=202608310730&pil=CLIDEN)
- **[18]** [Polymarket 2026 年 8 月 30 日各城市降水規則與結果](https://polymarket.com/event/where-will-it-rain-on-august-30-2026)
- **[19]** [Polymarket 如何提案、處理爭議與認定結果](https://docs.polymarket.com/concepts/resolution)
- **[20]** [Polymarket 的畫面報價與隱含機率](https://docs.polymarket.com/concepts/prices-orderbook)
