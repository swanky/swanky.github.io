---
layout: wiki-entry
wiki: web3
wiki_id: stablecoin-usdc
title: 穩定幣與 USDC：「一枚等於一美元」其實是兩件事
summary: 美元穩定幣以一美元為目標；讀 USDC 時要分清發行商答應用一美元兌回，和市場上實際換得到多少，這是兩件事。
description: 以 Circle 發行的 USDC 為例，從一美分的庫存查詢費認識穩定幣怎麼計價，並分清準備資產放在哪、誰有資格直接向發行商兌回、第三方平台的價格為何會偏離，以及轉錯地址為什麼撤不回。
aliases: [穩定幣, 美元穩定幣, USDC, USD Coin, stablecoin]
category: basics
order: 3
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

「一枚 USDC 等於一美元」這句話，其實說的是兩件事。一件是發行商答應用一美元把它兌回，另一件是你在市場上真的換得到一美元。前者寫在條款裡，後者沒有人保證。

穩定幣（stablecoin）是價值盯住法定貨幣的數位代幣，多數盯美元。USDC（舊稱 USD Coin）由 Circle 這家公司發行，目標是一枚值一美元。依發行商條款，每發行一枚，Circle 就持有一美元或等值的美元計價資產作為準備，並承諾以一比一兌回，有費用時從中扣除。

## 一個例子

你讓助理查一份球場附近的商店庫存。資料商的報價寫 0.01 枚 USDC，意思是用美元穩定幣計價，照目標價格約合一美分。你撥給這次查詢的預算也用 USDC 計，助理就能拿同一種單位比對費用。它按[錢包付款路線]({{ '/education/crypto/wiki/agent-payment-routes/' | relative_url }})轉給資料商，買到的是查詢結果。之後真的要買加油棒，店家收不收 USDC、賣多少，要看店家自己的報價。

## 往深一層

- **準備放在哪**：條款第 1 節寫，準備資產放在與 Circle 公司資金分開的帳戶。官網自述多數準備投資於一檔在美國證管會註冊的政府貨幣市場基金，並且每月公布由四大會計師事務所之一出具的準備證明。這些是發行商自己的說法。
- **誰能直接兌回**：條款把持有人分成兩種。開了 Circle Mint 帳戶（Circle 讓客戶直接用美元換幣、把幣兌回美元的帳戶）的人，可以直接向 Circle 兌回。沒有這個帳戶的人，條款明寫不算 Circle 的客戶，不能向它兌回，多半得透過交易所等平台換回美元。
- **利息歸誰**：條款寫明，準備資產生的利息不歸持幣的人。
- **在鏈上長什麼樣**：USDC 在每條鏈上的識別地址都不同，在 Base 這類以太坊相容的鏈上是一份智能合約的地址。小數位數也隨鏈而定，x402 文件列出的以太坊相容鏈都是六位，Stellar 鏈是七位。[Base 測試網報價單上的 10000]({{ '/education/crypto/wiki/x402-quote/' | relative_url }}) 就是這樣換算成 0.01 枚。
- **發行商的開關**：條款第 13 節寫 USDC 交易不可撤回，Circle 沒有能力追回已送出的交易。同一節也寫 Circle 保留封鎖特定地址的權利。封鎖限制的是之後的移轉，原本那筆交易仍在帳上。

## 容易誤會的地方

- 在第三方平台換美元，拿到的是當時有人願意成交的價格，可能高於或低於一美元。條款明寫 Circle 不保證其他平台上的價格。
- 穩定幣和銀行存款不同。持幣沒有利息，能不能直接兌回也看你的身分。
- 幣價穩不等於轉帳安全。地址填錯，已送出的[鏈上轉帳]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})無法由 Circle 撤回，只能請收款方另外轉回來，見[出錯誰能退]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})。

## 自己查證

- 打開 Circle 的 USDC 頁面，找流通量與準備金額兩個數字，注意旁邊標的日期。
- 打開〈USDC Terms〉第 2 節，找「User Type B」那一段，讀沒有 Circle Mint 帳戶的人能不能兌回。
- 同一份條款第 13 節，找「No guarantee of price stability on Third Party Platforms」。

## 在台灣

《虛擬資產服務法》在 2026 年 7 月 22 日公布，法規資料庫標示尚未生效，施行日期由行政院另定。條文第 3 條把穩定幣定義為價值與法定貨幣連結、以維持價值穩定的虛擬資產；第 34 條規定在我國發行穩定幣要向主管機關申請許可，許可前須會商中央銀行同意；第 36 條要求發行人維持十足的準備資產，並與自有財產分開。施行之前，這些規定還沒有開始適用。
