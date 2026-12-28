---
layout: wiki-entry
wiki: web3
wiki_id: identity-and-authorization
title: 身分與授權：這筆是本人點頭，還是錢包簽名？
summary: 你當場按指紋，核准的是眼前這張單。你先准助理花查詢費，店家也能核對它付了哪一筆，但不能拿這當作你同意買商品。
description: 你不在場時助理付了一筆錢，店家怎麼知道是你同意的？對照逐筆用臉部或指紋核准，與事先設好規則讓錢包簽名兩種做法，看懂簽名能證明什麼、不能證明什麼，以及 Visa 規則書怎麼定義代理交易裡的持卡人。
aliases: [身分驗證, 本人核准, 錢包簽名, 事先授權]
plain_title: 助理趁我睡覺付了錢，店家怎麼知道我同意哪一筆？
needs: 知道結帳時可以按指紋確認就能讀
prereq: [wallet, private-key-signature, address]
takeaways:
  - 當場按指紋，核准紀錄對應這張單
  - 事先同意可以只涵蓋查詢費
  - 簽名能核對付款條件，看不出本人在場
category: agent-pay
order: 10
verified: 2026-12-29
permalink: /education/crypto/wiki/identity-and-authorization/
nav_active: education
related: [agent-wallet-limits, eip-3009, ledger-guarantees, agent-payment-layers, web2-web3-five-questions]
deep:
  - title: 專欄：AI 代理付款實戰指南（買方：模型不拿私鑰）
    url: /technical/x402-agent-commerce-field-guide/#buyer
    note: 對照本人參與核准與付款工具依規則簽名的買方安排。
  - title: 專欄：AI 代理付款實戰指南（這麼多協定各管一層）
    url: /technical/x402-agent-commerce-field-guide/#stack
    note: 「人同意了什麼」和「這個代理是誰」分屬不同層的協定。
figure:
  src: /assets/img/diagrams/web3-wiki/identity-auth.svg
  width: 792
  height: 264
  src_m: /assets/img/diagrams/web3-wiki/identity-auth-m.svg
  width_m: 400
  height_m: 456
  alt: 標題「這筆付款，誰來點頭？」，左右兩欄。逐筆確認：你親自核准這一筆，結帳時用臉部辨識或指紋確認付款。事先授權：AI 助理用錢包簽名，你先訂好每筆付款上限，助理確認金額符合規則才簽名。
  caption: 逐筆確認是你在結帳當下點頭；事先授權是你先訂規則，助理照規則讓錢包簽名。
sources:
  - name: OpenAI〈Introducing ChatGPT Wallet〉
    url: https://openai.com/index/introducing-chatgpt-wallet/
    note: 2026-12-10 讀取，核對每次購買前檢視品項、總額與卡片再以臉部或指紋核准，以及核准會留下紀錄。
  - name: OpenAI 說明中心〈Making purchases with ChatGPT Wallet〉
    url: https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet
    note: 2026-12-29 讀取，核對適用對象、年滿 18 歲、美國帳單地址等條件，以及頁首標示的暫時無法使用。
  - name: Visa 核心規則與產品服務規則（2026 年 10 月 24 日版）
    url: https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf
    note: 2026-12-10 下載全文，核對詞彙表 Cardholder 與第 4.1.23 節對代理交易的要求。
  - name: 以太坊提案 ERC-3009〈Transfer With Authorization〉
    url: https://eips.ethereum.org/EIPS/eip-3009
    note: 2026-12-10 讀取，核對狀態為 Draft、六個簽名欄位，以及可由他人代付手續費。
  - name: x402 官方文件〈Quickstart for Buyers〉
    url: https://docs.x402.org/getting-started/quickstart-for-buyers
    note: 2026-12-10 讀取，核對買方套件預設每筆上限 1 美元。
  - name: Visa〈Trusted Agent Protocol〉新聞稿（2025-10-14）
    url: https://corporate.visa.com/en/sites/visa-perspectives/newsroom/visa-unveils-trusted-agent-protocol-for-ai-commerce.html
    note: 2026-12-10 讀取，核對協定用來協助商家辨識代理。
  - name: 萬事達卡〈Mastercard Unveils Agent Pay〉（2025-04-29）
    url: https://investor.mastercard.com/investor-news/investor-news-details/2025/Mastercard-Unveils-Agent-Pay-Pioneering-Agentic-Payments-Technology-to-Power-Commerce-in-the-Age-of-AI/default.aspx
    note: 2026-12-10 讀取，核對 Agentic Tokens 建立在既有的代碼化技術上。
  - name: 以太坊提案 ERC-8004〈Trustless Agents〉
    url: https://eips.ethereum.org/EIPS/eip-8004
    note: 2026-12-10 讀取，核對以 ERC-721 登記代理身分，並寫明付款不在範圍內。
---
## 白話說

昨晚你已經睡了，助理卻替你付了一筆錢。早上你想查的是「誰做的」和「我到底答應了什麼」。要找哪份紀錄，看你當初怎麼點頭。

**逐筆確認**，也就是當場同意。每次付款前，你看過這筆金額，再用臉部辨識或指紋核准。以後要查，可以把當時的核准紀錄和這張單對起來。

**事先授權**，也就是事先同意。你先訂好用途和[消費額度]({{ '/education/crypto/wiki/agent-wallet-limits/' | relative_url }})，助理在範圍內付款。這時動手的是[錢包]({{ '/education/crypto/wiki/wallet/' | relative_url }})，一支管理數位款項的程式。它在一張電子字條（數位的付款指示）上填好收款人和金額，再留下別人能核對的記號，叫作[簽名]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }})。這張字條就是[單筆轉帳授權]({{ '/education/crypto/wiki/eip-3009/' | relative_url }})。

收款方能從字條核對三件事：簽名出自哪個[地址]({{ '/education/crypto/wiki/address/' | relative_url }})（帳上用來辨認對象的代號）、付給誰、付多少。只看字條，認不出地址的主人是誰，也看不出你當時在不在螢幕前。

## 一個例子

假設助理替球隊買二十支加油棒。你看過畫面上的總價，才按指紋。球隊想知道你同意付多少，可以看這張訂單的核准紀錄。

如果你只交代「我睡覺時可以花點錢查庫存」，資料商收到的就是錢包對查詢費的簽名。這個簽名有效，也只代表那個地址同意付查詢費。就算店家有二十支現貨，誰都不能拿這個簽名認定你同意買下加油棒，付貨款要另外看你點過頭沒有。

## 往深一層

- **逐筆確認留下什麼**：開發 ChatGPT 的 [OpenAI]({{ '/education/crypto/wiki/who-is-who/' | relative_url }}) 在購物付款功能 ChatGPT Wallet 的公告中寫到，每次購買前使用者要檢視品項、總額與選用的卡片，再用臉部或指紋通過檢查，每次核准都留下一筆紀錄。說明頁列的條件包括美國符合資格的 Plus 與 Pro 用戶、年滿 18 歲、卡片帳單地址在美國；2026 年 12 月 29 日查核時，同一頁標示暫時無法使用。
- **規則書怎麼看代理**：[卡組織]({{ '/education/crypto/wiki/card-payment-roles/' | relative_url }}) Visa 在規則書的詞彙表中寫到，在代理交易裡，提供代理付款服務的業者被視為持卡人。第 4.1.23 節要求這類業者只能照持卡人訂下的條件購買。
- **錢包簽的內容**：[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})的[提案 ERC-3009]({{ '/education/crypto/wiki/eip-erc/' | relative_url }})（狀態是草案）定義的授權有六格：付款地址、收款地址、金額、生效時間、失效時間、一次性編號。簽完之後可以由別人送上[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})並代付[手續費]({{ '/education/crypto/wiki/transaction-id/' | relative_url }})。讓程式按次付費的 x402，其買方套件會在簽名前先檢查上限，預設每筆 1 美元。
- **代理自己是誰**：這是[另一層協定]({{ '/education/crypto/wiki/agent-payment-layers/' | relative_url }})的事。Visa 的 Trusted Agent Protocol 幫商家辨識來訪的代理，萬事達卡的 Agentic Tokens 給代理專用的代碼化卡號。以太坊的草案 ERC-8004 用登記的方式給代理一個身分，並寫明付款不在它的範圍內。

## 容易誤會的地方

- 簽名有效，本人未必在場。它只證明持有那把私鑰的程式簽了這些條件。
- 地址不記名。要把地址連到某個人，得另外拿出設定紀錄或帳戶資料。
- 同意小額查詢和同意買商品，是兩張不同的授權。
- 代理登記了身分，只代表查得到它是誰，可不可靠要另外判斷。

若球隊事後問「這是誰准的」：逐筆確認就找那次核准紀錄；事先授權就找當時設的限額，加上錢包實際簽過的內容。只報一串地址並不夠。

## 自己查證

1. 把「同意查庫存」和「核准買二十支」寫在兩行。替每一行圈出能證明它的紀錄：查詢費的簽名，還是你看過總價後的核准紀錄？
2. （進階）讀 OpenAI 說明頁，先看頁首有沒有標示暫停，再到 Availability 一段看逐筆核准開放給哪些人。
3. （進階）下載 Visa 公開的規則書，在詞彙表找 Cardholder，第二句就是代理交易的規定。
4. （進階）打開 ERC-3009 的提案頁，看頁首的狀態標示，再找 transferWithAuthorization 的參數，數數看是不是六格再加上簽名。
