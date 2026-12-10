---
layout: wiki-entry
wiki: web3
wiki_id: payment-receipt-rights
title: 付款、收據、使用權，各能證明什麼？
summary: 轉帳紀錄證明誰付了多少，賣方簽名的收據證明這筆錢對應哪次交易，作品能怎麼用則要看授權條款。
description: 帳上寫著你持有一張數位收藏，你卻未必能把那張圖印成月曆來賣。用買球隊合照的例子拆開付款紀錄、賣方簽名收據與使用權三層，對照 x402 收據的欄位與 ERC-721 的查詢函式，看懂每一層證明了什麼。
aliases: [簽名收據, 使用授權, 數位收藏, NFT 著作權]
category: agent-pay
order: 13
verified: 2026-12-10
permalink: /education/crypto/wiki/payment-receipt-rights/
nav_active: education
related: [x402, ledger-guarantees, who-refunds, x402-quote]
deep:
  - title: 專欄：AI 代理付款實戰指南（付款、收據、權利是三件事）
    url: /technical/x402-agent-commerce-field-guide/#layers
    note: 六種商品各需要做到哪一層，以及次數型套票為什麼不能只靠代幣。
illus:
  src: /assets/img/web3-wiki/payment-receipt-rights.webp
  alt: "AI 生成插畫：發光玻璃桌上並排一枚金幣和一張收據樣式的光板，實習生史旺姬舉起第三樣東西——一把金鑰匙，戴白色笑臉大帽的老師攤開手介紹這三樣東西。"
sources:
  - name: x402 官方文件〈Signed Offers & Receipts〉
    url: https://docs.x402.org/extensions/offer-receipt
    note: 2026-12-10 讀取，核對開啟後才會簽報價與收據、收據的四個欄位與選填的交易編號、兩種簽名格式。
  - name: 以太坊提案 ERC-721〈Non-Fungible Token Standard〉
    url: https://eips.ethereum.org/EIPS/eip-721
    note: 2026-12-10 讀取，核對狀態為 Final、ownerOf 函式，以及每枚代幣在合約內有唯一編號。
  - name: 以太坊提案 ERC-1155〈Multi Token Standard〉
    url: https://eips.ethereum.org/EIPS/eip-1155
    note: 2026-12-10 讀取，核對狀態為 Final。
  - name: 以太坊提案 ERC-5192〈Minimal Soulbound NFTs〉
    url: https://eips.ethereum.org/EIPS/eip-5192
    note: 2026-12-10 讀取，核對狀態為 Final，鎖定後轉讓函式必須失敗。
  - name: 以太坊提案 ERC-4907〈Rental NFT〉
    url: https://eips.ethereum.org/EIPS/eip-4907
    note: 2026-12-10 讀取，核對狀態為 Final，新增有到期時間的使用者角色。
  - name: 世界智慧財產權組織雜誌〈Non-fungible tokens (NFTs) and copyright〉（Andres Guadamuz，2021 年 12 月）
    url: https://www.wipo.int/en/web/wipo-magazine/articles/non-fungible-tokens-nfts-and-copyright-42365
    note: 2026-12-10 讀取，核對多數代幣交易不涉及著作權移轉，買到的是與作品相連的資料。
---
## 白話說

帳上清楚寫著你持有一張數位收藏，你卻未必能把那張圖印成月曆來賣。因為「付了錢」「買的是什麼」「買了之後能做什麼」是三個問題，各由不同的紀錄回答。

[公開帳本]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})上的轉帳紀錄回答第一題：哪個地址付了多少給誰。它不會說買的是哪件商品。賣方簽名的收據回答第二題，把這筆錢和某一次交易對起來。第三題要看商品附帶的使用條款；用代幣記錄「現在誰持有」只是其中一種憑證。

## 一個例子

假設你在攝影師的網站買了一張球隊合照，想印在義賣月曆上。網站用 [x402 按次付款]({{ '/education/crypto/wiki/x402/' | relative_url }})收費，並開啟了簽名收據。付款前的[報價單]({{ '/education/crypto/wiki/x402-quote/' | relative_url }})有賣方簽名，可以核對他開過什麼條件；付款後的收據列出你取用的網址、付款地址、網路和開立時間。半年後你換了電腦，攝影師憑這張收據找得回你的訂單。

至於月曆能不能印、能不能賣，收據上沒有寫，要看攝影師的授權條款。

## 往深一層

- **付款層**：鏈上轉帳紀錄有付款地址、收款地址、金額與所在的鏈。
- **收據層**：x402 的簽名報價與收據是延伸功能，賣方開啟才有。開啟後，伺服器在每次回覆報價時簽一份報價，內容是付法、網路、金額、收款地址與有效期限；每次成功交付時簽一份收據，內容是取用的網址（resourceUrl）、付款人地址（payer）、網路（network）、開立時間（issuedAt），交易編號是選填。簽名格式有兩種，拿到的人只要有收據和簽署者的公開金鑰就能驗。
- **權利層**：以太坊的 ERC-721 標準（狀態是定案）規定每枚代幣在合約裡有唯一編號，任何人都能用 ownerOf 查出某個編號現在由哪個地址持有。同系列還有幾個定案的標準：ERC-1155 讓同一款發很多份，ERC-5192 讓代幣鎖定後不能轉讓，ERC-4907 把持有人和使用者分開，使用權有到期時間。這些標準保證的是查詢方式一致，授權範圍、作品檔案放在哪裡、能保存多久，都不在裡面。

## 容易誤會的地方

- 代幣轉手之後，付款人不會跟著變。付款紀錄說的是當初誰付的，持有紀錄說的是現在誰拿著。
- 持有代幣，著作權不會跟著過來。世界智慧財產權組織雜誌的專文指出，多數這類交易並不涉及權利移轉。
- 簽名收據不是發票。它證明賣方對這筆交易說過什麼，不是稅務憑證，而且不是每個服務都會開。
- 不是每筆交易都需要代幣。只查一次資料，付款紀錄就夠了；[退款責任]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})更是這三層以外的事。

## 自己查證

1. 打開 ERC-721 的提案頁，找到 ownerOf 那一行，它只回傳一個地址。再搜尋 copyright，出現的只有這份文件本身的授權聲明。
2. 打開 x402 文件〈Signed Offers & Receipts〉，看收據的欄位表，逐格確認有沒有任何一格寫到「買方可以怎麼使用」。
3. 讀世界智慧財產權組織那篇專文，看作者怎麼說明買家實際買到的是什麼。
