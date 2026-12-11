---
layout: wiki-entry
wiki: web3
wiki_id: public-chains
kind: term
title: 以太坊、Base、Solana：這些「鏈」是什麼
summary: 以太坊、Base、Solana 都是開放給大家使用的記帳網路；查一筆轉帳，要先知道它記在哪一個網路上。
description: 從查不到社團收款紀錄的例子，認識以太坊、Base、Solana 這三個公開的記帳網路，Base 和以太坊的關係，以及網路名稱和幣名的差別。
aliases: [公有鏈, 公鏈, 公開鏈, public blockchain, 以太坊, 以太幣, Ethereum, ETH, Base, Solana, SOL, 第二層, Layer 2, L2, 主網, 鏈名]
category: basics
order: 12
verified: 2026-12-11
permalink: /education/crypto/wiki/public-chains/
nav_active: education
needs: 不用任何基礎
takeaways:
  - 鏈名告訴你去哪裡查帳
  - Base 和以太坊有什麼關係
  - 網路的名字和幣的名字是兩回事
analogy:
  title: 分校各自保管的借書紀錄
  text: 兩間分校都有圖書館，甚至買了同一本漫畫。朋友說她昨天借走一本，你得先問她在哪間分校刷卡，才知道該查哪份借閱紀錄。查轉帳也得先問網路名字，一邊的紀錄不能直接當成另一邊的。不像的地方是：分校之間互不相干，Base 卻會把自己的交易資料送一份到以太坊。
confused:
  - name: 區塊鏈
    text: 區塊鏈是這種共用帳本的總稱。以太坊、Base、Solana 是其中三本的名字。
    id: blockchain
  - name: 以太幣
    text: 以太坊是網路，以太幣（ETH）是這個網路上的幣，送交易時要用它付手續費。
  - name: Solana 與 SOL
    text: Solana 是網路的名字，SOL 是這個網路用來付手續費的幣。
related: [stablecoin-usdc, agent-payment-volume, x402-quote, mpp, eip-3009]
figure:
  src: /assets/img/diagrams/web3-wiki/term-public-chains.svg
  width: 960
  height: 556
  src_m: /assets/img/diagrams/web3-wiki/term-public-chains-m.svg
  width_m: 400
  height_m: 792
  alt: "左邊上下兩層：Base 在第二層，是 Coinbase 打造的鏈，自己處理交易，再送一份交易資料到第一層的以太坊（Ethereum）；以太坊的手續費用以太幣（ETH）付。右邊的 Solana 是另一條獨立的鏈，由自己的一群電腦處理交易，手續費用 SOL 付。兩邊之間標示各記各的帳。底部例子：活動費記在 Base，就到 Base 的紀錄找；拿去查以太坊的紀錄，會查不到。"
  caption: "每條鏈各記各的帳，查轉帳前先問清楚記在哪一條。"
sources:
  - name: 以太坊官方文件〈Intro to Ethereum〉
    url: https://ethereum.org/en/developers/docs/intro-to-ethereum/
    note: 2026-12-11 讀取，核對區塊鏈是多台電腦共同更新的公開資料庫、ETH 是以太坊的原生加密貨幣、送出交易要附一筆 ETH 給網路。
  - name: 以太坊官網〈Layer 2 是什麼〉與第二層網路列表
    url: https://ethereum.org/en/layer-2/learn/
    note: 2026-12-11 讀取，核對第二層是延伸以太坊的另一條區塊鏈、把一整批交易壓縮後當成一筆交易送到第一層（原文：A rollup posts a whole batch of layer 2 transactions to layer 1 as one transaction）、交易資料送到第一層而執行在第二層做。同日另開 ethereum.org/en/layer-2/networks/（頁面標題 Ethereum Layer 2 Explore networks），核對 Base 列在名單內；同一份名單也列了以太坊主網。
  - name: Base 官方部落格〈How Base is secured in layers〉（2026-11-24）
    url: https://www.base.org/blog/secured-in-layers
    note: 2026-12-11 讀取，核對 Base 把交易資料發布到以太坊、提款前狀態要先在以太坊上被證明、以太坊上的合約可以檢查證明。同日另開 docs.base.org/get-started/base，核對 Base 由 Coinbase 打造。
  - name: Solana 官網〈What is Solana?〉
    url: https://solana.com/learn/what-is-solana
    note: 2026-12-11 讀取（一般讀取工具被網站擋下，改用瀏覽器開啟，顯示的是簡體中文版），核對 Solana 是遍布各地的電腦組成的網路、任何能上網的人都可以用、SOL 是原生貨幣並用來付交易手續費、基礎費用每個簽名 0.000005 SOL。
---
## 白話說

查包裹要先知道是哪家物流送的。查一筆網路轉帳也一樣：就算手上有[交易編號]({{ '/education/crypto/wiki/transaction-id/' | relative_url }})，還得知道去哪裡找紀錄。

有一種帳本由很多台電腦一起保管，叫[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})。其中誰都可以查、誰都可以照規則送出交易的，叫公有鏈。公有鏈不只一條，各記各的帳。以太坊（Ethereum）和 Solana 是兩條各自獨立的鏈。

Base 是 Coinbase 這家公司打造的另一條鏈。它自己處理交易，再把交易資料送一份到以太坊。以太坊官網把這種延伸出來的鏈叫「第二層」，Base 就列在它的第二層網路名單裡。

## 一個例子

假設社團收到一筆活動費，付款的同學說紀錄在 Base。你打開查以太坊紀錄的網頁，把編號貼進去卻查不到。Base 雖然會送資料到以太坊，但以太坊官網說，第二層是把一整批交易壓縮後，當成一筆交易送過去。以太坊那邊記的是那一整批，活動費不會單獨列成一筆。那筆活動費的明細要到 Base 的紀錄裡找。這時可以請同學把網路名稱和那筆明細一起傳來。

## 要注意的地方

- 看收據先看網路，再看金額。只查了一個網路，還不能斷定對方沒付。
- 收款時也要先講好用哪個網路。同一個名字的幣可能同時出現在好幾條鏈上，各記各的，例子見[穩定幣與 USDC]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }})。
- 相似的名字要分清楚。Solana 指的是在哪裡記帳，SOL 指的是這個網路用來付手續費的幣。

## 往深一層

以太坊官網對第二層的說明是：它是延伸以太坊的另一條區塊鏈。常見的做法叫 rollup：把幾百筆交易打包起來，執行在自己這邊做，交易資料則送到以太坊（稱為第一層）。Base 的官方文章寫得更細：資料發布到以太坊之後，要從 Base 把錢提回以太坊，得先在以太坊上證明 Base 的帳是對的，以太坊上的合約可以直接檢查這份證明，不必把交易重算一遍。

Solana 由自己的一群電腦（官網稱為 validator）處理交易、維護安全。每筆交易的基礎費用以 SOL 計價，官網寫的是每個簽名 0.000005 SOL。

各條鏈多久記一批、手續費多少、用哪種幣付，規則都不同。讀到一個數字時，先看它是在哪條鏈上量的。
