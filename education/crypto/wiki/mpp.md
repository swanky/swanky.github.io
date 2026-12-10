---
layout: wiki-entry
wiki: web3
wiki_id: mpp
title: MPP 機器付款協定：在 Stripe，刷卡最少 0.50 美元，穩定幣最少 0.01
summary: MPP 是 Stripe 與 Tempo 共同制定的按次付款規則，商家可同時收卡片和穩定幣；經 Stripe 收款時，兩者的最低金額差了五十倍。
description: 從一美分的庫存查詢費讀懂機器付款協定：服務怎麼用 402 開價、代理帶什麼證明回來、卡片與穩定幣各自的最低金額與適用範圍，以及買方付穩定幣、商家卻照常入帳的原因。
aliases: [Machine Payments Protocol, MPP, 機器付款協定, 按次付費, Shared Payment Token]
category: agent-pay
order: 8
verified: 2026-12-10
permalink: /education/crypto/wiki/mpp/
nav_active: education
related: [agent-payment-routes, stablecoin-usdc, agent-payment-layers, x402]
deep:
  - title: 專欄：AI 代理付款實戰指南
    url: /technical/x402-agent-commerce-field-guide/#two-roads
    note: 看同一個付款協定如何橫跨刷卡與錢包兩條路。
sources:
  - name: Stripe：Machine Payments Protocol 發表公告
    url: https://stripe.com/blog/machine-payments-protocol
    note: 2026-12-10 讀取。核對由 Tempo 與 Stripe 共同撰寫、支援穩定幣與卡片，以及款項以商家預設幣別記入原有餘額。
  - name: Stripe 文件〈Machine Payments Protocol〉
    url: https://docs.stripe.com/payments/machine/mpp
    note: 2026-12-10 讀取。核對 402 回覆、授權後重送、收據的流程，卡片 0.50 美元與穩定幣 0.01 USDC 的最低金額，以及穩定幣自動換成法幣入帳。
  - name: Stripe 文件〈Machine payments〉
    url: https://docs.stripe.com/payments/machine
    note: 2026-12-10 讀取。核對 Stripe 同時支援 MPP 與 x402、各協定支援的鏈與幣別、適用地區、退款方式與分段計費的最低結算金額。
  - name: mpp.dev〈Protocol〉
    url: https://mpp.dev/protocol
    note: 2026-12-10 讀取。核對五步流程、三行表頭名稱與三種付款意圖。
  - name: mpp.dev〈Challenges〉
    url: https://mpp.dev/protocol/challenges
    note: 2026-12-10 讀取。核對付款要求的參數：編號與內容綁定、付法、付款型態、到期時間。
---
## 白話說

同一家金流公司的同一項服務，刷卡一筆最少收 0.50 美元，付穩定幣最少 0.01 USDC，門檻差了五十倍。查一次資料只值一美分的生意，走哪條路就由這個數字決定。

機器付款協定（Machine Payments Protocol，簡稱 MPP）是 Stripe 和 Tempo（一條區塊鏈的開發團隊）共同制定的開放規則，2026 年 3 月發表，讓程式不經過結帳頁就能向另一個服務問價、付款、取回資料。它和 [x402]({{ '/education/crypto/wiki/x402/' | relative_url }}) 一樣借用「需要付款」的代號 402：服務先回覆要付多少、接受哪些付法，代理依你給的條件決定買不買，付完再要一次，拿到資料和收據。特別的是商家可以收卡片，也可以收[穩定幣]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }})。

## 一個例子

一家庫存服務每查一次收一美分。依 Stripe 的文件，卡片單筆最低 0.50 美元，穩定幣單筆最低 0.01 USDC。這家服務若開放了穩定幣，一美分剛好過門檻。助理若只有卡片可用，就算額度還很多，也沒辦法用這個價格單獨刷一次。

## 往深一層

- **三個名詞**：服務在 402 回覆的 `WWW-Authenticate: Payment` 表頭放 Challenge（付款要求）。代理付款後，在 `Authorization: Payment` 表頭帶上 Credential（付款證明）重送。驗證通過，服務回覆資料與 `Payment-Receipt`（收據）。
- **付款要求裡寫什麼**：`id` 是與內容綁定的唯一編號，不能拿去重用；`method` 是付法，例如 `tempo` 或 `stripe`；`intent` 是付款型態，`charge` 一次付清，`session` 邊用邊計費，`subscription` 定期扣款；`expires` 是到期時間。
- **卡片怎麼授權**：卡片走 Shared Payment Token，一張讓代理動用客戶付款方式的授權，帶用量與期限限制。
- **穩定幣怎麼入帳**：依 Stripe 的文件，代理把穩定幣付到商家的鏈上收款地址，Stripe 自動換成法定貨幣，記進商家原有的 Stripe 餘額。文件列出的組合是 MPP 搭 Tempo 鏈或 Solana 鏈，x402 搭 Base 鏈。
- **比一美分更小**：邊用邊計費可以用不到一美分的單位累計，最低結算金額仍是 0.01 USDC。
- **誰能用**：Stripe 的文件寫，卡片授權開放給美國各州的商家，其他國家另有清單；穩定幣開放給紐約州以外的美國商家，美國以外要另外申請。
- **規格放在哪**：mpp.dev 把核心規格稱為「IETF Specification」，文件名是 Payment HTTP Authentication Scheme。IETF 是制定網際網路標準的工程組織，這份文件在那裡的審議進度，本條沒有查證。

## 容易誤會的地方

- 兩個最低金額是 Stripe 對這項服務訂的條件，不是所有刷卡的通則。
- 商家「支援機器付款」，還要看它實際開了哪種付法、這次收多少。
- 買方付穩定幣，不代表商家收到穩定幣。款項可以換成商家平常的幣別入帳，退款也能從 Stripe 後台處理。追一筆錢，要把[買方怎麼付]({{ '/education/crypto/wiki/agent-payment-routes/' | relative_url }})和賣方怎麼收分開看。
- MPP 和 x402 都回 402，放報價的位置不同。它們同在[付款與結算那一層]({{ '/education/crypto/wiki/agent-payment-layers/' | relative_url }})，Stripe 兩種都支援。

## 自己查證

- 打開 Stripe 文件〈Machine payments〉，找 Microtransactions 一段，看 0.50 USD 與 0.01 USDC 兩個數字。
- 打開 mpp.dev 的 Protocol 頁，找 Flow 那五步，對照三個表頭名稱。
- 動手算：服務每次查詢收 0.02 美元，卡片的 0.50 美元門檻相當於幾次查詢？答案是 25 次。
