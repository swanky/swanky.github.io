---
layout: wiki-entry
wiki: web3
wiki_id: stablecoin-usdc
title: 穩定幣與 USDC：「一枚等於一美元」其實是兩件事
summary: 美元穩定幣以一美元為目標；讀 USDC 時要分清發行商答應用一美元兌回，和市場上實際換得到多少，這是兩件事。
description: 以 Circle 發行的 USDC 為例，從一美分的庫存查詢費認識穩定幣怎麼計價，並分清準備資產放在哪、誰有資格直接向發行商兌回、第三方平台的價格為何會偏離，以及轉錯地址為什麼撤不回。
aliases: [穩定幣, 美元穩定幣, USDC, USD Coin, stablecoin]
plain_title: 手上的一枚幣，今天真的能換回一美元嗎？
needs: 知道一美元是一種金額就能讀
prereq: [stablecoin]
takeaways:
  - 一枚以一美元為目標，市價仍會變
  - 想直接換回美元，要先看資格
  - 發行商能凍結地址，無法撤回轉帳
category: basics
order: 2
verified: 2026-12-10
permalink: /education/crypto/wiki/stablecoin-usdc/
nav_active: education
related: [agent-payment-routes, mpp, ledger-guarantees, who-refunds, x402-quote]
deep:
  - title: 專欄：AI 代理付款實戰指南
    url: /technical/x402-agent-commerce-field-guide/#two-roads
    note: 看代理如何從專用錢包付穩定幣，以及這條路與刷卡的差異。
illus:
  src: /assets/img/web3-wiki/stablecoin-usdc.webp
  alt: "AI 生成插畫：一座金色大天平兩邊等高，一邊是一疊紙鈔樣式的方塊，一邊是發光的數位硬幣；實習生史旺姬放上一枚硬幣，戴白色笑臉大帽的老師扶著天平。"
sources:
  - name: Circle〈USDC Terms〉
    url: https://www.circle.com/legal/usdc-terms
    note: 2026-12-10 讀取（頁面標示 2026-10-15 更新）。核對第 1 節準備資產與分離帳戶、第 2 節兌回資格與一比一兌回承諾、第 13 節第三方平台價格、交易不可撤回與封鎖地址。
  - name: Circle：USDC 產品說明
    url: https://www.circle.com/usdc
    note: 2026-12-10 讀取。發行商自述：準備資產的組成、每月由會計師事務所出具準備證明、頁面公布流通量與準備金額。
  - name: Circle：USDC 名稱更新公告
    url: https://www.circle.com/blog/usd-coin-and-euro-coin-are-now-exclusively-usdc-and-eurc
    note: 2026-12-10 讀取（2023-09-22 發表）。核對 USDC 為正式名稱，USD Coin 為舊稱。
  - name: x402 官方文件〈Networks & Token Support〉
    url: https://docs.x402.org/core-concepts/network-and-token-support
    note: 2026-12-10 讀取。核對 USDC 在各鏈的識別地址不同，以太坊相容鏈為六位小數、Stellar 為七位。
  - name: 全國法規資料庫：虛擬資產服務法
    url: https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163
    note: 2026-12-10 讀取。核對公布日、尚未生效的標示、第 3 條穩定幣定義、第 34 條發行許可與第 36 條準備資產。
---
## 白話說

朋友說「這種幣一枚值一美元」。你可以接著問：「我拿去給誰，對方願意給我一美元？」發行它的公司答應怎麼換，和今天別人願意出多少錢買，是兩個問題。前一個寫在公司的條款裡，後一個沒有人保證。

像美元這樣由政府承認、可以用來清償債務的錢，叫法定貨幣。[穩定幣]({{ '/education/crypto/wiki/stablecoin/' | relative_url }})想讓價格貼近某個目標，多數以美元為目標。它是記在共用帳本上的數位單位，這種單位叫[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})。USDC（舊稱 USD Coin）就是一種，由 [Circle]({{ '/education/crypto/wiki/who-is-who/' | relative_url }}) 這家公司發行。

依 Circle 的條款，每發一枚，公司就留一美元或等值的美元資產當作準備（備著兌付的錢），並承諾讓符合資格的人用一枚換回一美元。如果有費用，要從兌回的金額扣除。手上有幣卻不能直接找公司換的人，得看別人願意付多少，當天可能換不到一美元。

## 一個例子

球賽前，你想知道附近哪家店還有加油棒，請能替你查資料的程式幫忙。提供庫存資料的人報價 0.01 枚 USDC。照一枚一美元的目標來算，這次查詢約花一美分。你給程式的預算也用 USDC 寫，它就能直接比對夠不夠付。

程式用[錢包]({{ '/education/crypto/wiki/wallet/' | relative_url }})這個收付款工具，[把查詢費轉給資料商]({{ '/education/crypto/wiki/agent-payment-routes/' | relative_url }})。付完得到的是庫存答案。真的要買加油棒，還得問店家賣多少、願不願意收 USDC。

## 往深一層

- **準備放在哪**：條款第 1 節寫，準備資產放在與 Circle 公司資金分開的帳戶。官網自述多數準備投資於一檔在美國證管會註冊的政府貨幣市場基金，並且每月公布由四大會計師事務所之一出具的準備證明。這些是發行商自己的說法。
- **誰能直接兌回**：條款把持有人分成兩種。開了 Circle Mint 帳戶（Circle 讓客戶直接用美元換幣、把幣兌回美元的帳戶）的人，可以直接向 Circle 兌回。沒有這個帳戶的人，條款明寫不算 Circle 的客戶，不能向它兌回，多半得透過交易所等平台換回美元。
- **利息歸誰**：條款寫明，準備資產生的利息不歸持幣的人。
- **在鏈上長什麼樣**：不同的[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})各有各的帳本。要在某本帳上認出 USDC，得看那本帳用哪串代碼標記它，這串代碼叫[地址]({{ '/education/crypto/wiki/address/' | relative_url }})。USDC 在每條鏈上的識別地址都不同。在 [Base]({{ '/education/crypto/wiki/public-chains/' | relative_url }}) 這類和以太坊相容的帳本上，它指向管理這種幣的程式，叫[智能合約]({{ '/education/crypto/wiki/smart-contract/' | relative_url }})。小數位數也隨鏈而定，讓程式自動付小額費用的 x402 文件列出的以太坊相容鏈都是六位，Stellar 鏈是七位。[Base 測試網報價單上的 10000]({{ '/education/crypto/wiki/x402-quote/' | relative_url }}) 就是這樣換算成 0.01 枚。
- **發行商的開關**：條款第 13 節寫 USDC 交易不可撤回，Circle 沒有能力追回已送出的交易。同一節也寫 Circle 保留封鎖特定地址的權利。封鎖限制的是之後的移轉，原本那筆交易仍在帳上。

## 容易誤會的地方

- 在第三方平台換美元，拿到的是當時有人願意成交的價格，可能高於或低於一美元。條款明寫 Circle 不保證其他平台上的價格。
- 穩定幣和銀行存款不同。持幣沒有利息，能不能直接兌回也看你的身分。
- 幣價穩不等於轉帳安全。地址填錯，已送出的[鏈上轉帳]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})無法由 Circle 撤回，只能請收款方另外轉回來，見[出錯誰能退]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})。

## 自己查證

- 動手算：一美元有一百美分。按一枚一美元的目標，0.01 枚是幾美分？再想想，這個算法能告訴你今天別人願意付多少嗎？
- 打開 Circle 的 USDC 頁面，找流通量與準備金額兩個數字，注意旁邊標的日期。
- （進階）打開〈USDC Terms〉第 2 節，找「User Type B」那一段，讀沒有 Circle Mint 帳戶的人能不能兌回。
- （進階）同一份條款第 13 節，找「No guarantee of price stability on Third Party Platforms」。

## 在台灣

《虛擬資產服務法》在 2026 年 7 月 22 日公布，截至 2026 年 12 月 10 日查核時，法規資料庫標示尚未生效，施行日期由行政院另定。條文第 3 條把穩定幣定義為價值與法定貨幣連結、以維持價值穩定的虛擬資產；第 34 條規定在我國發行穩定幣要向主管機關申請許可，許可前須會商中央銀行同意；第 36 條要求發行人維持十足的準備資產，並與自有財產分開。施行之前，這些規定還沒有開始適用。
