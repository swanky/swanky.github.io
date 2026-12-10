---
layout: wiki-entry
wiki: web3
wiki_id: identity-and-authorization
title: 身分與授權：這筆是本人點頭，還是錢包簽名？
summary: 逐筆確認留下的是「本人核准了這一筆」的紀錄；錢包簽名能核對的是「哪個地址同意了哪些付款條件」。
description: 你不在場時助理付了一筆錢，店家怎麼知道是你同意的？對照逐筆用臉部或指紋核准，與事先設好規則讓錢包簽名兩種做法，看懂簽名能證明什麼、不能證明什麼，以及 Visa 規則書怎麼定義代理交易裡的持卡人。
aliases: [身分驗證, 本人核准, 錢包簽名, 事先授權]
category: agent-pay
order: 10
verified: 2026-12-10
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
    note: 2026-12-10 讀取，核對適用對象、年滿 18 歲與美國帳單地址等條件。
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

你睡覺的時候，助理替你付了一筆錢。隔天店家、銀行和你自己，要怎麼確認「這筆是你同意的」？答案得拆成兩個問題：是誰在操作，以及他同意付的是哪一筆。

目前有兩種做法。第一種是逐筆確認：每次付款前，你看過金額，再用臉部或指紋核准，核准紀錄直接對應到這一筆。第二種是事先授權：你先設好[消費額度]({{ '/education/crypto/wiki/agent-wallet-limits/' | relative_url }})，助理在範圍內讓錢包簽一張[單筆轉帳授權]({{ '/education/crypto/wiki/eip-3009/' | relative_url }})。收款方能核對簽名出自哪個地址、付給誰、付多少，卻看不出地址的主人是誰，也看不出你當時在不在螢幕前。

## 一個例子

假設你請助理幫球隊買加油棒。結帳畫面列出二十支的總價，你看完才按指紋，日後有人問起，可以拿這筆核准紀錄對照金額。

換一種情況：你預先同意助理花小錢查庫存，資料商收到的是錢包對查詢費的簽名。這個簽名有效，也只代表那個地址同意付查詢費，資料商不能據此認定你同意買下二十支加油棒。

## 往深一層

- **逐筆確認留下什麼**：OpenAI 的 ChatGPT Wallet 公告寫，每次購買前使用者要檢視品項、總額與選用的卡片，再用臉部或指紋通過檢查，每次核准都留下一筆紀錄。說明頁列的條件是美國符合資格的 Plus 與 Pro 用戶、年滿 18 歲、卡片帳單地址在美國。
- **規則書怎麼看代理**：Visa 規則書的詞彙表寫，在代理交易裡，提供代理付款服務的業者被視為持卡人。第 4.1.23 節要求這類業者只能照持卡人訂下的條件購買。
- **錢包簽的內容**：以太坊提案 ERC-3009（狀態是草案）定義的授權有六格：付款地址、收款地址、金額、生效時間、失效時間、一次性編號。簽完之後可以由別人送上鏈並代付手續費。x402 的買方套件會在簽名前先檢查上限，預設每筆 1 美元。
- **代理自己是誰**：這是[另一層協定]({{ '/education/crypto/wiki/agent-payment-layers/' | relative_url }})的事。Visa 的 Trusted Agent Protocol 幫商家辨識來訪的代理，萬事達卡的 Agentic Tokens 給代理專用的代碼化卡號。以太坊的草案 ERC-8004 用登記的方式給代理一個身分，並寫明付款不在它的範圍內。

## 容易誤會的地方

- 簽名有效，本人未必在場。它只證明持有那把私鑰的程式簽了這些條件。
- 地址不記名。要把地址連到某個人，得另外拿出設定紀錄或帳戶資料。
- 同意小額查詢和同意買商品，是兩張不同的授權。
- 代理登記了身分，只代表查得到它是誰，可不可靠要另外判斷。

若球隊事後問「這是誰准的」：逐筆確認就找那次核准紀錄；事先授權就找當時設的限額，加上錢包實際簽過的內容。只報一串地址並不夠。

## 自己查證

1. 下載 Visa 公開的規則書，在詞彙表找 Cardholder，第二句就是代理交易的規定。
2. 打開 ERC-3009 的提案頁，看頁首的狀態標示，再找 transferWithAuthorization 的參數，數數看是不是六格再加上簽名。
3. 讀 OpenAI 說明頁的 Availability 一段，確認逐筆核准目前開放給哪些人。
