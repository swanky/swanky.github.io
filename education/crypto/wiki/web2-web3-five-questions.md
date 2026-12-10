---
layout: wiki-entry
wiki: web3
wiki_id: web2-web3-five-questions
title: 五個問題，分清楚傳統金融和區塊鏈
summary: 遇到任何「上鏈」的新東西，問五件事：誰記帳、誰能改帳、出錯誰能退、身分怎麼證明、誰判定結果。
description: 聽到「上鏈」，很容易以為整件事都由程式保證。用五個問題對照傳統金融（帳在機構）與區塊鏈（帳在鏈上）：誰記帳、誰能改帳、出錯誰能退、身分怎麼證明、誰判定結果，每一格都附上可以自己查的規則書或條款。
aliases: [Web2, Web3, 對照, 帳本, 上鏈]
category: basics
order: 1
verified: 2026-12-10
permalink: /education/crypto/wiki/web2-web3-five-questions/
nav_active: education
related: [ledger-guarantees, who-refunds, identity-and-authorization, uma-optimistic-oracle, stablecoin-usdc]
deep:
  - title: 專欄：AI 代理付款實戰指南（出事了誰負責）
    url: /technical/x402-agent-commerce-field-guide/#reality
    note: 前四個問題在這一節有實際案例。
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準（區塊鏈保證了什麼）
    url: /technical/taiwan-election-polymarket-scorecard/#chain
    note: 第五個問題「誰判定結果」從這一節讀起。
figure:
  src: /assets/img/diagrams/web3-wiki/five-questions.svg
  src_m: /assets/img/diagrams/web3-wiki/five-questions-m.svg
  width: 1000
  height: 600
  width_m: 440
  height_m: 900
  alt: 五個問題的對照表，分成傳統金融（帳在機構）、區塊鏈（帳在鏈上）、帳以外靠什麼三欄。誰記帳？發卡、收單機構與卡組織；帳本公開，多台電腦各自核對；貨到了沒，帳上看不出來。誰能改帳？符合條件時發卡機構可退回款項；送出就撤不回，退款得另轉一筆；發行商可凍結穩定幣 USDC，原交易仍在。出錯誰能退？發卡機構依刷卡爭議規則處理；看收款方是否願退，也看賣方條款；爭議還得靠契約、主管機關與法院。身分怎麼證明？本人用臉部辨識或指紋核准；用錢包簽名，錢包位址不記名；你事先設定上限，寫進程式。誰判定結果？交易所依規則判定市場結果；有人提案，有異議才投票，再把答案寫上鏈；選舉結果由選務機關與法院認定。最下方寫著：區塊鏈保證的是帳；帳以外靠人與制度。
  caption: 同樣五個問題，左邊問傳統金融，右邊問區塊鏈。最右邊一欄是「帳以外還要靠什麼」。
sources:
  - name: Visa 核心規則與產品服務規則（2026 年 10 月 24 日版）
    url: https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf
    note: 2026-12-10 下載全文，核對詞彙表的 Issuer、Acquirer、Dispute 與 Cardholder。
  - name: 以太坊官方文件〈Nodes and clients〉
    url: https://ethereum.org/en/developers/docs/nodes-and-clients/
    note: 2026-12-10 讀取，核對每個節點自行驗證所有交易與區塊。
  - name: 以太坊官方網站〈Ethereum security and scam prevention〉
    url: https://ethereum.org/en/security/
    note: 2026-12-10 讀取，核對送出的交易不可逆，除非收款人願意退回。
  - name: Circle〈USDC Terms〉（2026 年 10 月 15 日更新）
    url: https://www.circle.com/legal/usdc-terms
    note: 2026-12-10 讀取，核對第 13 節的交易不可撤回與封鎖地址條文。
  - name: 以太坊提案 ERC-3009〈Transfer With Authorization〉
    url: https://eips.ethereum.org/EIPS/eip-3009
    note: 2026-12-10 讀取，核對錢包簽名的授權欄位，狀態為 Draft。
  - name: OpenAI 說明中心〈Making purchases with ChatGPT Wallet〉
    url: https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet
    note: 2026-12-10 讀取，核對核准購買需要臉部或指紋等生物辨識。
  - name: Polymarket 技術文件〈Resolution〉（網際網路檔案館 2026-11-03 存檔）
    url: https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution
    note: 依 2026-11 的存檔內容，2026-12-10 讀取存檔頁，核對提案後兩小時異議期，第二次提案仍被異議才交代幣持有人投票。
---
## 白話說

新聞只要出現「上鏈」「去中心化」，聽起來就像整件事都交給程式保證了。拆開來看，區塊鏈通常只接手其中一段。要分清是哪一段，可以固定問五個問題。

| 問題 | 傳統金融（帳在機構） | 區塊鏈（帳在鏈上） | 帳以外還要靠什麼 |
|---|---|---|---|
| 誰記帳 | 發卡機構、收單機構與卡組織 | 公開帳本，許多節點各自驗證 | 貨到了沒，帳上看不出來 |
| 誰能改帳 | 符合條件時，發卡機構可以把款項退回 | 送出就撤不回，要退款只能另外轉一筆 | 發行商可以凍結，但原本那筆不會消失 |
| 出錯誰能退 | 發卡機構依卡片爭議規則處理 | 看收款方願不願意退，以及賣方條款怎麼寫 | 契約、主管機關、法院 |
| 身分怎麼證明 | 本人核准，例如臉部或指紋 | 錢包簽名；位址本身不記名 | 你事先設定、寫進程式的上限 |
| 誰判定結果 | 交易所依自己的規則判定 | 有人提案，有異議才進入投票，答案寫上鏈 | 選舉本身由選務機關與法院認定 |

## 一個例子

假設有個新服務說：「用穩定幣買加油棒，全程上鏈。」拿五個問題去問它。誰記帳？轉帳那一筆確實在公開帳本上。誰能改帳？沒有人，所以付錯了撤不回。出錯誰能退？要看店家願不願意另外轉回來。身分怎麼證明？店家只看得到一個錢包地址。誰判定貨到了沒？還是店家、物流和你。

五題問完會發現，這個服務換掉的只有第一格，其他四格仍然靠公司、契約和法律。問題愈往下，愈不是程式能決定的事。

## 往深一層

每一格都有可以翻的文件：

- **誰記帳**：Visa 規則書的詞彙表定義了發卡機構（Issuer）與收單機構（Acquirer）。以太坊文件寫，每個節點都自己照共識規則驗證所有交易與區塊。細節見[公開帳本能證明什麼]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})。
- **誰能改帳**：Visa 把爭議（Dispute）定義為「發卡機構退回給收單機構的一筆交易」。以太坊官網寫，送出的交易不可逆。[USDC]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }}) 發行商 Circle 的條款第 13 節保留封鎖地址的權利，同一節也寫它無法撤回已發起的交易。
- **出錯誰能退**：見[付款出錯，誰能把錢退回來]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})。
- **身分怎麼證明**：錢包簽的授權只有付款地址、收款地址、金額、時效與一次性編號，沒有姓名。見[身分與授權]({{ '/education/crypto/wiki/identity-and-authorization/' | relative_url }})。
- **誰判定結果**：以一個鏈上預測市場的文件為例，有人提出答案後有兩小時的異議期；被異議就重新提案，第二次仍被異議，才交給代幣持有人投票。見 [UMA 樂觀預言機]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})。

## 容易誤會的地方

- 「記在鏈上」不等於「是真的」。鏈上保證這筆紀錄沒有被偷改，不保證寫進去的內容符合現實。
- 「不能改帳」聽起來安全，換個角度就是「付錯了沒人能幫你撤回」。
- 發行商能凍結，卻退不回原本那筆。凍結限制的是之後的移轉。
- 答案寫上了鏈，來源仍然是人。區塊鏈只負責把答案記下來。

## 自己查證

1. 下載 Visa 公開的規則書，在詞彙表依序找 Issuer、Acquirer、Dispute 三個詞，三條定義加起來就是左邊那一欄。
2. 打開 Circle 的 USDC 條款第 13 節，找 block 和 not reversible，看「能凍結」與「不能撤回」怎麼同時成立。
3. 下次看到標榜「上鏈」的產品，拿這張表逐格問，數數看它實際換掉了幾格。

區塊鏈保證的是帳；帳以外，靠人與制度。
