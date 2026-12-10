---
layout: wiki-entry
wiki: web3
wiki_id: prediction-market-history
title: 從愛荷華電子市場到 Augur、Gnosis，預測市場怎麼走上鏈？
summary: 預測市場比區塊鏈老，大學先用它做研究，Augur 把它搬上以太坊，Gnosis 留下一套今天還在用的份額合約。
description: 沿著愛荷華大學的研究市場、Augur 在以太坊上的嘗試、Gnosis 的條件代幣三個例子，看懂今天的預測市場各從前人那裡接手了什麼：誰管帳、誰回報答案、份額怎麼拆開與兌回，以及監管為什麼一路跟著。
aliases: [愛荷華電子市場, Iowa Electronic Markets, IEM, Augur, Gnosis, Conditional Tokens]
category: prediction
order: 5
verified: 2026-12-10
permalink: /education/crypto/wiki/prediction-market-history/
nav_active: education
related: [prediction-market, why-on-chain, yes-no-shares, uma-optimistic-oracle]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#chain
    note: 專欄拆開現代市場的配對與記帳，可以和早期大學管理帳戶的方式對照。
sources:
  - name: 愛荷華大學商學院〈Iowa Electronic Markets 常見問題〉
    url: https://iemweb.biz.uiowa.edu/about-iem/faq/
    note: 2026-12-10 讀取，核對研究與教學目的、帳戶 5 到 500 美元、兩封函件的日期與適用的市場
  - name: Fortune〈Augur 上線報導〉（2018-07-09）
    url: https://fortune.com/2018/07/09/augur-coin-crypto-rep-vitalik-buterin/
    note: 媒體報導。2026-12-10 讀取，記載 Augur 在 2015 年募得約 550 萬美元，並於報導當週上線
  - name: "Peterson 等人〈Augur: a decentralized oracle and prediction market platform〉"
    url: https://arxiv.org/abs/1501.01042
    note: Augur 白皮書，2015-01-05 初版。2026-12-10 讀取摘要，核對由代幣持有人押代幣回報結果、可加碼提出異議
  - name: Gnosis〈Conditional Tokens 開發者文件〉
    url: https://gnosis-conditional-tokens.readthedocs.io/en/latest/developer-guide.html
    note: 2026-12-10 讀取，核對五個動作的名稱、題目編號的算法與 ERC-1155 介面
  - name: Polymarket 官方文件〈Positions & Tokens〉（網頁存檔 2026-11-03）
    url: https://web.archive.org/web/20261103220445/https://docs.polymarket.com/concepts/positions-tokens
    note: 依 2026-11 的存檔內容，核對兩種份額以 ERC-1155 餘額記帳
  - name: 美國商品期貨交易委員會（CFTC）新聞稿 8478-22（2022-01-03）
    url: https://www.cftc.gov/PressRoom/PressReleases/8478-22
    note: 2026-12-10 讀取，核對 140 萬美元罰款、未取得指定或註冊的違規事由，以及結束不合規市場的要求
---

## 白話說

預測市場比區塊鏈老得多。一九九二年，美國一所大學辦的市場就拿到了主管機關的函件，讓人用真錢買賣「選舉結果」的合約，那時還沒有任何一條區塊鏈。

今天的鏈上預測市場，是三次嘗試一棒接一棒留下來的：

| 誰 | 做了什麼 | 留下什麼 |
|---|---|---|
| 愛荷華電子市場 | 大學為研究與教學而辦，校方管帳 | 在主管機關不追究的條件下運作，規模很小 |
| Augur | 把市場建在以太坊上 | 把[記帳與結算搬上區塊鏈]({{ '/education/crypto/wiki/why-on-chain/' | relative_url }}) |
| Gnosis | 寫出「條件代幣」智能合約 | 一套各種題目都能共用的份額規則 |

## 一個例子

想像甲題問週日的路跑賽會不會因高溫取消，乙題問社區圖書館會不會在年底前重新開放。兩題的答案要找不同單位的公告核對，但都用得上同一個動作：先把一組[「會」與「不會」的份額]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})拆開，答案確定後再按結果兌回。

Gnosis 的條件代幣就是讓不同題目共用這套動作的合約，Polymarket 的份額到今天還用它記帳。共用的只有記帳方式。誰出題、誰認定路跑賽有沒有取消，仍然看各題自己的規則。

## 往深一層

**愛荷華電子市場（Iowa Electronic Markets）。**校方的常見問題寫明，它是為研究與教學而辦的期貨市場，用的是真錢，每個帳戶只能放 5 到 500 美元。美國商品期貨交易委員會（CFTC）的部門在 1992 年 2 月 5 日與 1993 年 6 月 18 日各發一封 no-action letter，意思是在函中條件下不追究，適用範圍是它的政治與經濟指標市場。

**Augur。**白皮書初版在 2015 年 1 月。外面發生了什麼事，由持有它代幣的人押上代幣回報；不服的人可以押更多代幣提出異議。依媒體報導，它在 2015 年募得約 550 萬美元，2018 年 7 月上線。

**Gnosis 條件代幣（Conditional Tokens）。**合約依序有五個動作：`prepareCondition` 登記一道題與指定的回報者，`splitPosition` 拆出份額，`mergePositions` 合併回去，`reportPayouts` 由回報者寫入答案，`redeemPositions` 兌回。題目的編號由回報者、題目代號、結果數三樣算出來，所以換一個回報者就是另一道題。份額採 ERC-1155 格式。

**接棒的人也碰到監管。**2022 年 1 月，CFTC 以未取得指定或註冊為由，命 Polymarket 的營運公司繳 140 萬美元罰款，並結束不合規的市場。

## 容易誤會的地方

- 函件不等於核准。那兩封信只適用特定的研究市場，而這個市場每個帳戶最多只能放 500 美元。
- 上鏈沒有解決「答案誰說了算」。做法換過好幾種：Augur 交給代幣持有人回報，條件代幣交給合約指定的回報者寫入，Polymarket 現在交給 [UMA 樂觀預言機]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})的程序。

## 自己查證

- 打開愛荷華電子市場的常見問題，搜尋 no-action，兩封信的日期和 $5 to $500 都在同一頁。
- 讀 Gnosis 開發者文件，對照上面五個動作的名稱，看 conditionId 是用哪三個參數算的。
- 讀 CFTC 新聞稿 8478-22 的標題與第一段，核對罰款金額和理由。
