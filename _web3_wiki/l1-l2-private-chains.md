---
layout: wiki-entry
wiki: web3
wiki_id: l1-l2-private-chains
title: 第一層、第二層與私有鏈：Layer 1、Layer 2（rollup）和許可制區塊鏈差在哪
seo_title: Layer 1、Layer 2（rollup）與私有鏈差在哪？
summary: 第一層是自己記帳、自己維護安全的公開區塊鏈；第二層把很多筆交易打包，把資料送回第一層；許可制區塊鏈只讓認識的成員參與記帳。差別在誰能參與、費用怎麼算、要信任誰。
description: 為什麼有這麼多條鏈？從誰能參與記帳、手續費、要信任誰三個問題，分清公開的第一層、疊在上面的第二層（rollup），以及公司或聯盟自己架的許可制區塊鏈。不推薦任何一條鏈。
aliases: [第一層, 第二層, Layer 1, Layer 2, L1, L2, rollup, rollups, 卷疊, 擴容, 私有鏈, 私鏈, 聯盟鏈, 許可制區塊鏈, 許可鏈, permissioned blockchain, permissionless blockchain, 無須許可, Hyperledger Fabric]
plain_title: 為什麼有這麼多條鏈？公開的、疊在上面的、公司自己架的，差在哪？
needs: 先知道區塊鏈是很多台電腦一起保管的帳本
prereq: [blockchain, public-chains]
takeaways:
  - 第一層自己記帳，第二層把資料送回第一層
  - 打包能分攤手續費，但第二層還年輕
  - 許可制只讓認識的成員記帳，信任來自約定
category: basics
order: 25
verified: 2026-12-11
permalink: /education/crypto/wiki/l1-l2-private-chains/
nav_active: education
related: [public-chains, blockchain, ledger-guarantees, bitcoin-value-and-mining, transaction-id]
sources:
  - name: 以太坊官網〈Layer 2 是什麼〉
    url: https://ethereum.org/en/layer-2/learn/
    note: 2026-12-11 讀取（以原始頁面全文比對原句）。核對第二層是延伸以太坊、繼承以太坊安全保證的另一條區塊鏈；以太坊與比特幣是第一層；rollup 把數百筆交易合成第一層上的一筆，分攤第一層手續費；交易資料送到第一層、執行由 rollup 另外做；許多第二層仍年輕、帶實驗性質（many of the projects are still young and somewhat experimental），沒有一個像以太坊主網那樣經過長期考驗。
  - name: 以太坊開發者文件〈Scaling〉
    url: https://ethereum.org/en/developers/docs/scaling/
    note: 2026-12-11 讀取。核對 rollup 在第一層之外執行交易，再把資料送到第一層達成共識；側鏈是與主網並行的獨立區塊鏈，依自己選的共識規則運作（run under their own chosen rules of consensus and block parameters）；同頁把側鏈歸在安全與主網分開取得的一類（derive their security separately from Mainnet）。兩句已逐字比對。
  - name: Hyperledger Fabric 官方文件〈Introduction〉
    url: https://hyperledger-fabric.readthedocs.io/en/latest/whatis.html
    note: 2026-12-11 讀取（以原始頁面全文比對原句）。核對無須許可的區塊鏈幾乎任何人都能參與、參與者匿名；許可制區塊鏈在一群已知、已識別、通常經過審核的成員之間運作，信任來自治理模式，例如法律協議或處理爭議的框架；Fabric 可用不需要原生加密貨幣、不需要挖礦的共識方式；通道是成員另組的子網路，只有參與通道的節點看得到那批交易；私有資料功能提供類似的保護。
---
## 白話說

學校裡的公告可以貼在穿堂的大布告欄，誰都看得到、誰都能申請張貼。班上也可以有自己的聯絡簿，只有班上同學和導師能寫。兩者都是記錄，差在誰能參與。

區塊鏈也有這樣的分別：

- **第一層（Layer 1）**：自己記帳、自己維護安全的公開[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})。以太坊官網舉的例子是以太坊和比特幣。有哪些公開的鏈，見[以太坊、Base、Solana]({{ '/education/crypto/wiki/public-chains/' | relative_url }})。
- **第二層（Layer 2）**：疊在第一層上面的另一條鏈。常見做法叫 rollup（打包）：在自己這邊處理很多筆交易，再把這批交易的資料合成一筆，送回第一層保存。
- **許可制區塊鏈**：一群彼此認識的公司或機構自己架，只有被接受的成員能參與記帳。常聽到的「私有鏈」「聯盟鏈」，本條放在這一類一起談。

## 一個例子

園遊會一個攤位一天賣出三百份炒麵。每賣一份就跑去學務處登記一次，學務處的櫃台會被擠爆，排隊也要花時間。改成攤位自己記一整天的帳，收攤時把整本帳交到學務處存檔，學務處只要收一次。

第二層的打包就像這樣。依以太坊官網的說明，rollup 把數百筆交易合成第一層上的一筆，第一層的[手續費]({{ '/education/crypto/wiki/transaction-id/' | relative_url }})（處理一筆交易指示要付的費用）由這一批人分攤，每個人付的就少了。

如果改成只讓班上幾個幹部記帳，別班的人不能插手，這就接近許可制區塊鏈。

## 三個問題比一比

| | 誰能參與記帳 | 費用 | 要信任誰 |
|---|---|---|---|
| 第一層 | 公開，照規則誰都能加入 | 每筆交易付鏈上手續費 | 整個網路的規則與參與者 |
| 第二層 | 交易在第二層處理，資料送回第一層 | 一批交易分攤第一層的手續費 | 第一層，加上第二層自己的設計 |
| 許可制 | 只有被接受的成員 | 不一定需要自己的加密貨幣 | 成員之間的約定與治理 |

## 往深一層

- **第二層的安全從哪來**：以太坊官網寫，rollup 把交易資料送到第一層，所以能繼承以太坊的安全。同一頁也寫，許多第二層還年輕、帶實驗性質，沒有一個像以太坊主網（以太坊自己這條第一層）那樣經過長期考驗。
- **側鏈不算這種第二層**：側鏈是和以太坊主網並行的另一條獨立區塊鏈。以太坊開發者文件寫，它照自己選的共識規則（參與者怎麼對帳本內容取得一致）運作，安全不是從主網來的。
- **許可制的取捨**：Hyperledger Fabric（一套開源的許可制區塊鏈軟體）的官方文件寫，無須許可的鏈幾乎誰都能參與，參與者是匿名的；許可制鏈的成員是已知、已識別、通常經過審核的，信任來自治理方式，例如法律協議。因為成員彼此知道身分，Fabric 可以用不需要[挖礦]({{ '/education/crypto/wiki/bitcoin-value-and-mining/' | relative_url }})、也不需要自己發行[加密貨幣]({{ '/education/crypto/wiki/cryptocurrency/' | relative_url }})的方式取得共識。它還有「通道」的設計：幾個成員另開一個小網路，裡面的交易只有參與的成員看得到。相對地，外人不能自由加入，也看不到這些交易。

## 容易誤會的地方

- 第二層也是區塊鏈，在上面的轉帳有自己的紀錄。查一筆轉帳之前，先確認它記在哪一條鏈上。
- 「繼承第一層的安全」是設計目標。各個第二層做到多少不一樣，官網也提醒，沒有一個第二層像以太坊主網那樣經過長期考驗。
- 許可制鏈不需要挖礦，不表示比較不安全或比較安全，它換的是要信任的對象。

## 自己查證

- 動手算：一筆第一層手續費假設是 30 元，一批打包了 300 筆交易，每筆平均分攤多少？這裡的 30 元是假設，用來看分攤的效果。
- （進階）打開以太坊官網〈What is layer 2?〉，找「Rollups bundle (or 'roll up') hundreds of transactions」那一句。
- （進階）打開 Hyperledger Fabric 文件〈Introduction〉，找「Permissioned vs Permissionless Blockchains」那一節。
