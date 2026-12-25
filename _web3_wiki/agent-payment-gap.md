---
layout: wiki-entry
wiki: web3
wiki_id: agent-payment-gap
title: AI 都幫你挑好了，為什麼最後還是你自己結帳？
kt: AI 都幫你挑好了，｜為什麼最後｜還是你自己結帳？
summary: 店家要說清楚收多少，你要說清楚准買什麼。付完還要留紀錄，才查得出這筆錢買了什麼、誰點頭的。
description: 一般結帳流程是替「本人在場」設計的。從一張含運費的加油棒訂單，分清店家開了什麼價、你答應了什麼、付完留下哪些證據，並對照各協定實際用哪些欄位補這三樣。
aliases: [付款缺口, 報價, 付款授權, 付款紀錄]
plain_title: AI 幫我挑好了禮物，為什麼還要我自己結帳？
starter: true
needs: 有過網購結帳的經驗就能讀
prereq: []
takeaways:
  - 店家要寫清楚收多少、付給誰
  - 金額超出你答應的範圍就要再問
  - 訂單和扣款明細要能對得起來
category: agent-pay
order: 2
verified: 2026-12-10
permalink: /education/crypto/wiki/agent-payment-gap/
nav_active: education
related: [ai-agent, x402-quote, identity-and-authorization, payment-receipt-rights]
deep:
  - title: 專欄：AI 代理付款實戰指南
    url: /technical/x402-agent-commerce-field-guide/#gap
    note: 作者請 AI 挑交換禮物的六步紀錄，斷點就在第六步。
figure:
  src: /assets/img/diagrams/web3-wiki/payment-gap.svg
  width: 960
  height: 396
  src_m: /assets/img/diagrams/web3-wiki/payment-gap-m.svg
  width_m: 400
  height_m: 628
  alt: 標題「AI 助理為什麼卡在付款？」。上排三步：1 交代採買，你指定商品和預算；2 找商品、比價，助理把商品放進購物車；3 準備付款，要結帳還缺下面三樣。下排「付款缺什麼？」三格：報價，讓助理讀出金額、幣別和收款人；授權，你同意買什麼、最多花多少、授權到什麼時候；紀錄，事後查得到誰同意付款、錢付給了誰。
  caption: 助理能找商品、放進購物車，要替你付款，還缺報價、授權和紀錄三樣。
sources:
  - name: x402 官方文件〈HTTP 402〉
    url: https://docs.x402.org/core-concepts/http-402
    note: 2026-12-10 讀取。核對報價、付款授權、結算結果各放在哪一行表頭，以及報價含金額、網路與收款地址。
  - name: x402 第二版規格書
    url: https://raw.githubusercontent.com/x402-foundation/x402/main/specs/x402-specification-v2.md
    note: 2026-12-10 讀取。核對第 5.1 至 5.3 節的報價、授權與結算結果欄位名稱。
  - name: Google Cloud：Agent Payments Protocol（AP2）發表公告
    url: https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol
    note: 2026-12-10 讀取。核對 Mandate、Intent Mandate、Cart Mandate 的說明與「不可否認的稽核軌跡」一句。
  - name: x402 官方文件〈Signed Offers & Receipts〉
    url: https://docs.x402.org/extensions/offer-receipt
    note: 2026-12-10 讀取。核對賣方簽名的報價與收據是開啟後才有的延伸功能。
---
## 白話說

專欄作者請 AI 挑交換禮物。從問需求、找商品、比價，到查商品是否取得授權、試戴，這五步都由 AI 完成。第六步是付款，作者自己打開購物網站結了帳。

AI 的能力沒有問題，卡住的是結帳流程。你結帳時要輸入密碼、收簡訊驗證碼，再到銀行的頁面確認付款。這些關卡都在確認付錢的是本人，理由很正當，卻沒有替能幫你辦事的 [AI 助理]({{ '/education/crypto/wiki/ai-agent/' | relative_url }})留位置。要讓助理代付，得補上三樣東西。

1. **讀得懂的報價**。店家照固定格式寫好價錢，讓助理讀得出金額、幣別（用哪種錢付）和收款人。
2. **有邊界的授權**。你說明准買什麼、最多花多少、同意到什麼時候。
3. **講得清楚的紀錄**。付完要留紀錄，日後才查得出誰同意、錢去了哪裡。

下次讀到助理付款的新方案，可以先問它補的是哪一樣。

## 一個例子

你准助理今天跟這家店買二十支加油棒，連運費最多一千元。店家先報九百元，選好配送方式卻變成一千零五十元。這時報價有了，你給的額度卻不夠。就算結帳頁還開著，助理也不能沿用你對舊價格的同意，得拿新的含運總額回來問你。

## 往深一層

這三樣東西在現有的方案裡各有對應的實物。雙方交換資料用的共同規則叫作[協定]({{ '/education/crypto/wiki/protocol/' | relative_url }})。x402 讓程式按次付款，AP2 則把人同意的條件寫成可以核對的紀錄。下面三列分別看價錢、誰點頭，以及付完留下什麼。

| 缺的 | 誰在補 | 實際寫了什麼 |
|---|---|---|
| 報價 | [x402 的報價單]({{ '/education/crypto/wiki/x402-quote/' | relative_url }}) | `amount`（金額）、`asset`（幣種）、`payTo`（收款人）、`network`（在哪本共同核對的帳上付款，即哪條[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})） |
| 授權 | AP2 的 Mandate（授權憑證）；[錢包]({{ '/education/crypto/wiki/wallet/' | relative_url }})留下的[簽名]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }}) | Intent Mandate 記你事先開的條件，Cart Mandate 記你核准的品項與價格；[EIP-3009]({{ '/education/crypto/wiki/eip-3009/' | relative_url }}) 簽名含金額、收款人、起訖時間 |
| 紀錄 | x402 的[結算]({{ '/education/crypto/wiki/settlement/' | relative_url }})結果；選用的簽名收據 | `transaction`（帳上可查的[交易編號]({{ '/education/crypto/wiki/transaction-id/' | relative_url }})）、`payer`（付款[地址]({{ '/education/crypto/wiki/address/' | relative_url }})）；收據由賣方簽名 |

AP2 是 [Google]({{ '/education/crypto/wiki/who-is-who/' | relative_url }}) 在 2025 年 9 月發表的 Agent Payments Protocol。它把人在場與不在場分開處理：你當場核准購物車，簽的是 Cart Mandate；你事先交代「開賣就買、不超過某個價錢」，簽的是 Intent Mandate，條件符合時代理才能替你產生購物車。Google 稱這一串從意圖、購物車到付款的紀錄是「不可否認的稽核軌跡」，意思是事後能沿著紀錄核對每一步同意了什麼。

## 容易誤會的地方

- 紀錄不等於扣款明細。你核准了新總額，幾天後只收到十八支，銀行明細只認得出店家和金額。要請店家補寄，還需要那張寫著二十支的訂單。兩份對得上，才說得清少了什麼。
- 留下證據不等於有人負責。協定（雙方程式共用的規則）能記下誰授權了什麼，買錯了誰賠，要看賣方條款與法律，見[付款、收據、權利是三件事]({{ '/education/crypto/wiki/payment-receipt-rights/' | relative_url }})。

## 自己查證

1. 動手試：翻出最近一筆網購，找出這三樣各在哪裡。報價是結帳頁的總額，授權是你按下確認與銀行驗證的那一刻，紀錄是訂單編號加上扣款明細。
2. （進階）打開 Google Cloud 的 AP2 公告，找「How it works」一段，讀 Intent Mandate 與 Cart Mandate 各在什麼情境簽。
3. （進階）打開 x402 文件〈HTTP 402〉，找列出三行表頭的那張表，對照報價、授權、結算結果各走哪個方向。
