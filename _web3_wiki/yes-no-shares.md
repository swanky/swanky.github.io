---
layout: wiki-entry
wiki: web3
wiki_id: yes-no-shares
title: 「會」賣 70 美分，是什麼意思？
summary: 一道是非題拆成「會」與「不會」兩種份額，判定勝出的每份換回一美元，所以結案前的價格可以粗略讀成機率。
description: 用「明天會下雨嗎」的例子，看懂 Yes 與 No 各代表哪個結果、70 美分為什麼可以粗讀成七成，再往下看份額在智能合約裡怎麼拆開、合併與兌回，以及結案時那一美元從哪裡來。
aliases: [Yes／No 份額, Yes/No Shares, 70¢, 條件代幣]
plain_title: 一張寫著「會下雨」的憑證，為什麼值七十美分？
needs: 知道一美元等於一百美分就能讀
prereq: [prediction-platforms]
takeaways:
  - 一張憑證只對應一個答案
  - 今天的價格和明天能領的錢不同
  - 猜中的人領到的錢從哪裡來
category: prediction
order: 2
verified: 2026-12-10
permalink: /education/crypto/wiki/yes-no-shares/
nav_active: education
related: [prediction-market, price-and-volume, price-as-information, prediction-market-history, win-probability-vs-vote-share, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#what
    note: 專欄用一張圖對照結果揭曉前的買賣價格與結案後的金額。
figure:
  src: /assets/img/diagrams/web3-wiki/yes-no-shares.svg
  width: 880
  height: 424
  src_m: /assets/img/diagrams/web3-wiki/yes-no-shares-m.svg
  width_m: 400
  height_m: 678
  alt: 預測市場的兩種份額，以「明天會下雨嗎？」為例。Yes 代表會下雨，示意價格每份 70 美分，下雨時換回 1 美元，沒下雨就歸零。No 代表不會下雨，示意價格每份 30 美分，沒下雨時換回 1 美元，下雨就歸零。圖下方註明，70 美分的 Yes 價格可讀成市場估計約七成機會下雨。
  caption: 七十美分是結果揭曉前的示意價格，結案金額取決於最後判定的答案。
sources:
  - name: Polymarket 官方文件〈Positions & Tokens〉（網頁存檔 2026-11-03）
    url: https://web.archive.org/web/20261103220445/https://docs.polymarket.com/concepts/positions-tokens
    note: 依 2026-11 的存檔內容，核對兩種份額以 ERC-1155 餘額記帳與結算金額
  - name: Gnosis〈Conditional Tokens 開發者文件〉
    url: https://gnosis-conditional-tokens.readthedocs.io/en/latest/developer-guide.html
    note: 2026-12-10 讀取，核對拆開、合併、回報結果與兌回四個動作的名稱與說明
  - name: Gnosis ConditionalTokens 智能合約原始碼
    url: https://raw.githubusercontent.com/gnosis/conditional-tokens-contracts/master/contracts/ConditionalTokens.sol
    note: 2026-12-10 讀取，核對合約宣告為 ERC1155，以及答案未回報前拒絕兌回的錯誤訊息
  - name: Polymarket 官方文件〈Prices & Orderbook〉（網頁存檔 2026-11-08）
    url: https://web.archive.org/web/20261108184908/https://docs.polymarket.com/concepts/prices-orderbook
    note: 依 2026-11 的存檔內容，核對畫面報價、買賣價差與最近成交價的關係
  - name: Wolfers 與 Zitzewitz〈Interpreting Prediction Market Prices as Probabilities〉（舊金山聯邦準備銀行工作論文 2006-11）
    url: https://www.frbsf.org/research-and-insights/publications/working-papers/interpreting-prediction-market-prices-as-probabilities/
    note: 2026-12-10 讀取摘要，核對價格通常接近交易者看法的平均、有時帶偏差
---

## 白話說

想像桌上有兩張紙，一張寫「會下雨」，另一張寫「不會下雨」。先約好，明天猜中的那張能換 1 美元，另一張換不到錢。今天還不知道答案，如果你看到「會」比「不會」貴，就知道買賣的人比較看好下雨。

[預測市場]({{ '/education/crypto/wiki/prediction-market/' | relative_url }})裡，這種可以買賣的憑證叫「份額」。一道是非題有兩種份額，「會」（Yes）和「不會」（No）。

## 一個例子

上圖問「明天會下雨嗎？」假設「會」每份 70 美分（寫作 70¢），「不會」每份 30 美分。答對能換回 100 美分，「會」的價格是這筆錢的七成。旁觀者可以粗略讀成：當時市場估計下雨的機會約七成。

結果隔天整天放晴，「會」換不到錢。「不會」昨天只值 30 美分，今天能換回 1 美元。這 1 美元是拿回的全部，裡面已經包含原先付出的錢。

## 往深一層

兩張憑證最後只有一張要付錢，那 1 美元從哪裡來？[Polymarket]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) 是國外買賣這類憑證的網站。它用 Gnosis 團隊開發的程式，先收下一筆錢，再記下誰持有哪種憑證。這種照規則執行的程式叫[智能合約]({{ '/education/crypto/wiki/smart-contract/' | relative_url }})。

這套程式叫[條件代幣]({{ '/education/crypto/wiki/prediction-market-history/' | relative_url }})（Conditional Tokens）。每種答案各用一種[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})記帳。[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})這個公開記帳網路有一項[編號 ERC-1155 的共用格式]({{ '/education/crypto/wiki/eip-erc/' | relative_url }})，讓同一份合約管理多種代幣，條件代幣的份額用的就是這個格式。讀下表時，先看右欄的動作，再對照左欄的程式名稱。

| 動作 | 做什麼 |
|---|---|
| `splitPosition` | 存入一單位抵押的錢，拆成 Yes 與 No 各一份 |
| `mergePositions` | 把成對的一組合併，換回那一單位 |
| `reportPayouts` | 由出題時指定的回報者把答案寫進合約 |
| `redeemPositions` | 答案回報後，勝出的份額兌回 |

從這幾條規則可以推出兩件事。第一，結案時的一美元來自拆開時存進合約的那筆錢，沒有人另外發獎金。第二，一組 Yes 加 No 隨時能合併換回一單位，所以兩邊價格加起來會被拉回一美元附近。

答案還沒回報就想兌回，合約會拒絕，錯誤訊息是 result for condition not received yet。

## 容易誤會的地方

- 70 美分不代表七成的人選了 Yes。它是買賣雙方用錢拉扯出來的價格，看不出兩邊各有多少人。
- 價格讀成機率是近似。研究預測價格的經濟學者 Wolfers 與 Zitzewitz 指出，偏多少要看交易者多怕風險、看法多分歧。
- 示意圖的兩個價格剛好加起來一美元，真實市場上買方和賣方各開各的價，中間有價差。讀截圖時先分辨它是[畫面報價還是最近成交價]({{ '/education/crypto/wiki/price-and-volume/' | relative_url }})。
- 三個人以上的選舉，每個結果各開一題。最被看好的人價格可以低於五成，[勝率也不等於得票率]({{ '/education/crypto/wiki/win-probability-vs-vote-share/' | relative_url }})。

## 自己查證

- 動手讀一題：某題三個選項，價格分別是 45、35、20 美分（示意）。最被看好的選項隱含機率多少？答案是約 45%，不到一半，仍然排第一。
- （進階）打開出處裡的合約原始碼，搜尋 `contract ConditionalTokens is ERC1155` 和 `result for condition not received yet`，兩句都找得到。
- （進階）讀 Gnosis 開發者文件裡 `splitPosition` 與 `mergePositions` 的說明，核對上表的拆開與合併。

這些都只需要讀文件。在台灣不能對選舉下注，界線見[台灣選舉預測的法律界線]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
