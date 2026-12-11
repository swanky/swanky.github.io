---
layout: wiki-entry
wiki: web3
wiki_id: x402-quote
title: 報價單上寫 10000，為什麼只要付 0.01 枚？
summary: 價錢寫一萬，先看它在數什麼。範例把一枚幣分成一百萬小份，一萬份就是 0.01 枚。還要核對幣種和收款人。
description: 跟著 x402 規格書的範例逐格讀一張報價單：金額為什麼用最小單位、測試網和正式網的代號只差一個數字、哪個地址辨認幣種、哪個地址收款，以及代理看到哪些情況應該停下來。
aliases: [付款條件, Payment Requirements, PaymentRequired, 固定金額報價]
plain_title: 報價寫一萬，怎麼知道實際要付多少錢？
needs: 會做除法就能看懂報價範例
prereq: [token, address]
takeaways:
  - 一萬要先看是在數哪種單位
  - 認幣種和認收款人要看不同欄
  - 試用環境和正式付款要分清楚
category: agent-pay
order: 6
verified: 2026-12-10
permalink: /education/crypto/wiki/x402-quote/
nav_active: education
related: [x402, eip-3009, agent-wallet-limits, stablecoin-usdc]
deep:
  - title: 專欄：AI 代理付款實戰指南
    url: /technical/x402-agent-commerce-field-guide/#x402
    note: 作者 2026-11-28 在自己電腦上從測試服務拿到的報價單全文，與逐格說明。
  - title: 專欄：AI 代理付款實戰指南
    url: /technical/x402-agent-commerce-field-guide/#buyer
    note: 付款程式在簽名前逐項核對的五件事：付到哪裡、付給誰、用什麼付、付多少、付幾次。
sources:
  - name: x402 第二版規格書
    url: https://raw.githubusercontent.com/x402-foundation/x402/main/specs/x402-specification-v2.md
    note: 2026-12-10 讀取。核對第 5.1.1 節範例的每個值、第 5.1.2 節的欄位定義、第 11.1 節的網路代號。
  - name: x402 官方文件〈Networks & Token Support〉
    url: https://docs.x402.org/core-concepts/network-and-token-support
    note: 2026-12-10 讀取。核對 Base Sepolia 的代號、USDC 的合約地址與六位小數。
  - name: Circle 開發者文件〈USDC Contract Addresses〉
    url: https://developers.circle.com/stablecoins/usdc-contract-addresses
    note: 2026-12-10 讀取。核對範例的代幣地址與 Circle 公布的 Base Sepolia 測試用 USDC 地址相同。
---
## 白話說

報價寫著 10000，你會先問「一萬個什麼？」程式不用小數點記帳。假設一枚幣可以切成一百萬小份，報價每數一份就寫 1。這種不能再細分的小份，就叫「最小單位」。一萬份除以一百萬，實際要付 0.01 枚。一枚切成幾份，每種幣不一樣，所以要先認出是哪種幣，才讀得出金額。

[x402]({{ '/education/crypto/wiki/x402/' | relative_url }}) 讓程式按次付費。店家用固定格式開價，每一格意思固定，助理能逐格核對。讀的順序是：先看這個價格能買到什麼，再看店家接受哪些付法，最後逐格核對用哪本帳、哪種幣、多少錢、付給誰。列了好幾種付法時，挑你准用的一種就好，不必把每一種的金額加起來。

## 一個例子

假設助理要幫你買一次庫存查詢。拿 x402 文件裡的示範報價來看，金額欄寫 10000，指定的幣叫 [USDC]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }})。USDC 是一種[穩定幣]({{ '/education/crypto/wiki/stablecoin/' | relative_url }})，目標是一枚值一美元。它可以記到小數點後六位，剛好就是上面說的一百萬份，所以 10000 除以一百萬，等於 0.01 枚。

範例用的是練習版的 USDC，記在練習用的帳上。這張報價只是文件裡的示範，沒有人因此付過錢。

除了價錢，還要看兩串[地址]({{ '/education/crypto/wiki/address/' | relative_url }})，也就是帳上用來辨認對象的代號。一串告訴助理是哪種[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})，另一串才是要付給誰。也要確認用的是練習用的帳，還是真的會付錢的帳。哪一格對不上，就先停下來。完整的六格欄位表在「往深一層」。

## 往深一層

以下節錄 x402 [規格書]({{ '/education/crypto/wiki/protocol/' | relative_url }})的示範報價。這裡用的[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})是多台電腦共同核對的帳本。[Base]({{ '/education/crypto/wiki/public-chains/' | relative_url }}) 是其中一條，它的練習環境叫 Base Sepolia。

| 欄位 | 範例值 | 意思 |
|---|---|---|
| `scheme` | `exact` | 付法是固定金額，報多少就付多少 |
| `network` | `eip155:84532` | Base Sepolia，Base 這條鏈的測試網 |
| `amount` | `10000` | 一萬個最小單位 |
| `asset` | `0x036C…CF7e` | 代幣的合約地址，用來辨認幣種 |
| `payTo` | `0x2096…287C` | 收款地址，錢要去的地方 |
| `maxTimeoutSeconds` | `60` | 賣方允許這次付款完成的最長秒數 |

- **網路代號**：`network` 採用 CAIP-2 格式，寫成命名空間、冒號、編號三段。`eip155:84532` 是測試網，`eip155:8453` 是 Base 正式網，兩者只差尾巴一個 2。一邊是練習用的代幣，一邊是真錢，所以程式要整串比對。
- **選項清單**：整張報價放在 `accepts` 這個清單裡，每一項是一種賣方接受的付法。
- **不限於代幣**：依規格書的欄位定義，`asset` 也可以填法定貨幣的代碼，`payTo` 可以填「商家」這類角色名稱。同一種格式將來可以接鏈以外的金流。
- **範例值會變**：規格書範例的時限是 60 秒，專欄作者在自己電腦上實測拿到的那張是 300 秒，收款地址也是測試用的佔位地址。兩張是不同的報價單，欄位相同，值由賣方決定。
- **付款之後**：買方回傳的授權會把選定的這一項原樣帶回去，賣方才能核對買方同意的就是這張報價。

## 容易誤會的地方

- 單上有兩串地址，用途不同。`asset` 辨認幣種，`payTo` 才是收款人。報價單上的代幣名稱可以亂寫，合約地址（指出是哪種幣的那串）才算數。
- 金額很低也不能放行。只要收款地址和事先約定的不同，助理就該在留下同意付款的[簽名]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }})之前停下來。
- 時限到了不代表可以重付。結果不明時先對帳，再決定下一步。

代理該做的事，是把鏈、幣種、收款人、金額逐格對過你給的允許清單，再對照[錢包額度]({{ '/education/crypto/wiki/agent-wallet-limits/' | relative_url }})。任何一格不符就不簽。

## 自己查證

1. 動手算：同樣六位小數，`amount` 寫 2500000 是多少枚？答案是 2.5 枚。
2. 想看真的從服務拿回來的報價單，讀專欄的實測紀錄。
3. （進階）打開規格書第 5.1.1 節，找「Example PaymentRequired object」，把上表六格逐一對過去。
4. （進階）打開 USDC 發行商 [Circle]({{ '/education/crypto/wiki/who-is-who/' | relative_url }}) 的〈USDC Contract Addresses〉，在測試網表格找 Base Sepolia 那一列，比對地址是不是 `0x036CbD53842c5426634e7929541eC2318f3dCF7e`。
