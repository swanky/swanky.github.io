---
layout: wiki-entry
wiki: web3
wiki_id: web2-web3-five-questions
title: 五個問題，分清楚傳統金融和區塊鏈
summary: 遇到任何「上鏈」的新東西，問五件事：誰記帳、誰能改帳、出錯誰能退、身分怎麼證明、誰判定結果。
description: 聽到「上鏈」，很容易以為整件事都由程式保證。用五個問題對照傳統金融（帳在機構）與區塊鏈（帳在鏈上）：誰記帳、誰能改帳、出錯誰能退、身分怎麼證明、誰判定結果，每一格都附上可以自己查的規則書或條款。
aliases: [Web2, Web3, 對照, 帳本, 上鏈]
plain_title: 網購改用公開帳本付款，出錯時還能找誰？
needs: 有網購或手機付款的經驗就能讀
prereq: [blockchain]
takeaways:
  - 誰記下付款，誰能處理退款
  - 核准付款和證明本人姓名有什麼差別
  - 貨到底到了沒，該向誰找證據
category: basics
order: 3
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

網購付了錢，包裹卻沒來。你可能會問店家「查得到我的付款嗎？」再問「誰能幫我退款？」店家若回答「全程上鏈」，只答了其中一部分。

把紀錄放到[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})上就叫「上鏈」。許多台電腦各自核對同一本帳，不必交給一家公司說了算。店家若把這叫作「去中心化」，可以問下面五個問題，看看還有哪些事要靠店家處理。

| 想問什麼 | 刷卡或由公司處理 | 用公開帳本的例子 | 還得看什麼 |
|---|---|---|---|
| 誰記帳？ | 發卡給你、替店家收款、連接雙方的機構各有紀錄 | 多台電腦核對同一筆付款 | 貨到了沒，要查送貨紀錄 |
| 誰能改帳？ | 符合條件，發卡給你的機構可以把款項退回 | 轉帳確認後要退款，得另外轉一筆 | 有些幣的發行公司能限制之後轉出，原來那筆仍在 |
| 出錯誰能退？ | 發卡給你的機構依爭議規則處理 | 要看收款方願不願意退、賣方怎麼約定 | 有爭議還得看契約，找主管機關或法院 |
| 怎麼表示我同意？ | 例如用臉部或指紋確認付款 | 付款工具能證明有人同意轉這筆錢，帳上沒寫姓名 | 程式也可以照你事先設定的金額上限處理 |
| 誰認定事情的結果？ | 例如交易所照自己的規則判定題目的答案 | 有的平台先讓人報答案，反覆有人反對才投票，最後把答案記下來 | 選舉誰當選仍由選務機關與法院認定 |

## 一個例子

假設店家說可以用[穩定幣]({{ '/education/crypto/wiki/stablecoin/' | relative_url }})買加油棒。這是一種想讓價格跟著美元等貨幣走的數位貨幣。你用[錢包]({{ '/education/crypto/wiki/wallet/' | relative_url }})這個付款工具同意轉帳，店家可以查到付了多少。帳上顯示的是用來收付款的一串代碼，叫[地址]({{ '/education/crypto/wiki/address/' | relative_url }})，光看代碼認不出你的姓名。

拿上面五個問題去問這家店。誰記帳？轉帳那一筆確實記在公開帳本上。誰能改帳？沒有人能單方面把原來那筆劃掉，所以付錯了撤不回。出錯誰能退？要看店家願不願意另外轉一筆回來。怎麼表示我同意？你的錢包同意了這筆轉帳，店家看到的只有一個地址。誰認定加油棒到了沒？還是店家、物流和你，店家得拿出物流紀錄才能答。

五題問完會發現，這家店換掉的只有第一格，其他四格仍然靠公司、契約和法律。問題愈往下，愈不是程式能決定的事。

## 往深一層

每一格都有可以翻的文件：

- **誰記帳**：卡組織 Visa 的規則書稱發卡給你的機構為[發卡機構]({{ '/education/crypto/wiki/card-payment-roles/' | relative_url }})（Issuer），幫店家收款的為收單機構（Acquirer）。[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})是公開帳本的一種。它的文件寫，每個節點都自己照共識規則驗證所有交易與區塊。細節見[公開帳本能證明什麼]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})。
- **誰能改帳**：Visa 把爭議（Dispute）定義為「發卡機構退回給收單機構的一筆交易」。以太坊官網寫，送出的交易不可逆。[USDC]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }}) 發行商 Circle 的條款第 13 節保留封鎖地址的權利，同一節也寫它無法撤回已發起的交易。
- **出錯誰能退**：見[付款出錯，誰能把錢退回來]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})。
- **怎麼表示我同意**：以[錢包簽名]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }})核准轉帳為例，ERC-3009 這份[提案]({{ '/education/crypto/wiki/eip-erc/' | relative_url }})裡的授權列出付款地址、收款地址、金額、時效與一次性編號，沒有姓名。見[身分與授權]({{ '/education/crypto/wiki/identity-and-authorization/' | relative_url }})。
- **誰認定事情的結果**：以國外[預測市場平台]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) Polymarket 的文件為例，有人提出答案後有兩小時的異議期；被異議就重新提案，第二次仍被異議，才交給鎖住[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})的人投票。見 [UMA 樂觀預言機]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})。這類平台在台灣不能拿來對選舉下注，見[法律界線]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。

## 容易誤會的地方

- 「記在鏈上」不等於「是真的」。鏈上保證這筆紀錄沒有被偷改，不保證寫進去的內容符合現實。
- 「不能改帳」聽起來安全，換個角度就是「付錯了沒人能幫你撤回」。
- 發行商能凍結，卻退不回原本那筆。凍結限制的是之後的移轉。
- 答案寫上了鏈，來源仍然是人。區塊鏈只負責把答案記下來。

## 自己查證

1. 下次看到標榜「上鏈」的產品，拿這張表逐格問，數數看它實際換掉了幾格。
2. （進階）下載 Visa 公開的規則書，在詞彙表依序找 Issuer、Acquirer、Dispute 三個詞，用這三條定義核對表裡刷卡記帳與退款的分工。
3. （進階）打開 Circle 的 USDC 條款第 13 節，找 block 和 not reversible，看「能凍結」與「不能撤回」怎麼同時成立。

區塊鏈保證的是帳；帳以外，靠人與制度。
