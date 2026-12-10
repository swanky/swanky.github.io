---
layout: wiki-entry
wiki: web3
wiki_id: agent-payment-layers
title: ACP、AP2、UCP、MPP、x402：這麼多協定，其實各管一層
summary: 看到新的代理付款名詞，先問它解決哪一層：找商品與下單、授權、身分，還是付款與結算。
description: 新聞說代理付款是「協定大戰」，把它們排開會發現多數不在同一層。用訂十個便當的過程分清四層各回答什麼問題、每層有哪些方案與提出者，以及真正同層較勁的只有哪兩組。
aliases: [代理付款協定, ACP, AP2, UCP, Trusted Agent Protocol, ERC-8004, 四層分工]
category: agent-pay
order: 4
verified: 2026-12-10
permalink: /education/crypto/wiki/agent-payment-layers/
nav_active: education
related: [agent-payment-gap, identity-and-authorization, agent-payment-routes, mpp, x402]
deep:
  - title: 專欄：AI 代理付款實戰指南
    url: /technical/x402-agent-commerce-field-guide/#stack
    note: 四層圖、各家「全都接」的實例，以及 Visa 一個接口接四種協定的出處。
figure:
  src: /assets/img/diagrams/web3-wiki/payment-layers.svg
  width: 920
  height: 404
  src_m: /assets/img/diagrams/web3-wiki/payment-layers-m.svg
  width_m: 400
  height_m: 528
  alt: 標題「AI 購物的四層分工」，由上到下四層。第 4 層付款與結算：錢怎麼付到賣家手上？例如 x402。第 3 層身分：助理是誰？能信任它嗎？例如 Trusted Agent Protocol。第 2 層授權：你同意買什麼？最多花多少？例如 AP2。第 1 層找商品與下單：有什麼商品？怎麼下單？例如 ACP。
  caption: 把協定按用途分成四層，每層回答一個問題；同一家店可以同時用好幾層。
sources:
  - name: OpenAI：Instant Checkout 與 Agentic Commerce Protocol 發表公告
    url: https://openai.com/index/buy-it-in-chatgpt/
    note: 2026-12-10 讀取（2025-09-29 發表）。核對 ACP 與 Stripe 共同打造、由 ChatGPT 把訂單內容傳給商家。
  - name: Google Developers Blog：Universal Commerce Protocol 說明
    url: https://developers.googleblog.com/en/under-the-hood-universal-commerce-protocol-ucp/
    note: 2026-12-10 讀取。核對 UCP 由 Google 與 Shopify 等公司共同開發。
  - name: Google Cloud：Agent Payments Protocol（AP2）發表公告
    url: https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol
    note: 2026-12-10 讀取（2025-09-17 發表）。核對 Mandate 的定義，以及同日與 Coinbase 等推出接 x402 的擴充。
  - name: Google：AP2 捐給 FIDO Alliance 公告
    url: https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/
    note: 2026-12-10 讀取（2026-04-28 發表）。核對捐贈對象與日期。
  - name: Visa：Trusted Agent Protocol 發表公告
    url: https://corporate.visa.com/en/sites/visa-perspectives/newsroom/visa-unveils-trusted-agent-protocol-for-ai-commerce.html
    note: 2026-12-10 讀取。核對與 Cloudflare 合作、使用代理專屬的密碼學簽名、建立在 HTTP Message Signature 標準上。
  - name: 以太坊提案 ERC-8004
    url: https://eips.ethereum.org/EIPS/eip-8004
    note: 2026-12-10 讀取。核對狀態為草案，以及「付款不在本協定範圍」一句。
  - name: Stripe 文件〈Machine payments〉
    url: https://docs.stripe.com/payments/machine
    note: 2026-12-10 讀取。核對 Stripe 同時支援 MPP 與 x402，以及 Shared Payment Token 的說明。
  - name: Linux Foundation：x402 Foundation 正式運作新聞稿
    url: https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications
    note: 2026-12-10 讀取（2026-07-14 發表）。核對 Premier 會員名單。
---
## 白話說

一年多的時間裡，新聞接連冒出 ACP、AP2、UCP、MPP、x402 一串縮寫，標題寫著「協定大戰」。把它們排開來看，多數根本不在同一層。

協定是兩邊約好怎麼交換資料的規則。買一樣東西要回答四個問題，多數協定只回答其中一題：

| 層 | 回答的問題 | 方案 | 誰提出的 |
|---|---|---|---|
| 1 找商品與下單 | 店裡有什麼、怎麼下單 | ACP、UCP | OpenAI 與 Stripe；Google 與 Shopify 等 |
| 2 授權 | 你同意買什麼、最多花多少 | AP2 的授權憑證（Mandate）、Shared Payment Token | Google；Stripe |
| 3 身分 | 這個代理是誰、可不可信 | Trusted Agent Protocol、Agentic Tokens、ERC-8004 | Visa 與 Cloudflare；Mastercard；以太坊草案 |
| 4 付款與結算 | 錢實際怎麼過去 | 卡組織網路、[x402]({{ '/education/crypto/wiki/x402/' | relative_url }})、[MPP]({{ '/education/crypto/wiki/mpp/' | relative_url }}) | Coinbase 提出，現由 x402 Foundation 管理；Stripe 與 Tempo |

縮寫的全名：ACP 是 Agentic Commerce Protocol（代理商務協定），UCP 是 Universal Commerce Protocol（通用商務協定），AP2 是 Agent Payments Protocol（代理付款協定），MPP 是 Machine Payments Protocol（機器付款協定）。這四層是為了好懂而做的整理，不是官方分類。

## 一個例子

你請助理替讀書會訂十個便當。店家接到「六葷四素」（第 1 層），還得知道你有沒有同意含運總額（第 2 層）。即使店家驗過來訪的助理確實是它聲稱的那一個（第 3 層），這也只說明它是誰，不代表你答應了這張單，仍要看你給的[購買授權]({{ '/education/crypto/wiki/identity-and-authorization/' | relative_url }})。倘若店裡只剩五個葷便當，改成五葷五素，助理還是原來那個，訂單內容卻變了，要回頭對照你有沒有同意換餐。最後才是錢怎麼付（第 4 層）。

## 往深一層

- **實際發生的是「全都接」**：Stripe 的文件寫自己同時支援 MPP 與 x402。Google 發表 AP2 的同一天，就和 Coinbase 等夥伴推出把 x402 接進來的擴充。依專欄整理的 Visa 公告，Visa 在 2026 年 4 月推出的 Intelligent Commerce Connect 一個接口接 Trusted Agent Protocol、MPP、ACP、UCP 四種。x402 Foundation 的最高等級會員名單裡，Visa、Mastercard、American Express 與 Stripe、Google、Coinbase、Circle 並列。
- **同層正面較勁的只有兩組**：依專欄作者的判斷，是 x402 與 MPP（都做機器按次付費）、ACP 與 UCP（都管怎麼下單）。
- **治理往中立組織移動**：AP2 在 2026 年 4 月 28 日由 Google 捐給 FIDO Alliance（一個制定開放標準的產業協會），x402 在 2026 年交給 Linux Foundation 旗下的基金會。
- **身分層的做法**：Mastercard 的 Agentic Tokens 是給代理專用的代碼化卡號。Trusted Agent Protocol 建立在 HTTP Message Signature（替網路請求簽名的既有標準）上，讓商家分辨可信的代理與惡意機器人。ERC-8004 目前是草案，原文寫明付款不在它的範圍，處理的是代理的身分與信譽。

## 容易誤會的地方

- 「等贏家出來再說」問錯了方向。要賣實體商品和要收一美分的查詢費，該看的層不同，答案也不同。
- 授權層的 AP2 不挑付款方式，刷卡和穩定幣都能搭。第 4 層的 MPP 也是卡片與穩定幣都收，所以這張表不能簡化成「卡片派對上鏈派」，見[兩條付款路線]({{ '/education/crypto/wiki/agent-payment-routes/' | relative_url }})。

## 自己查證

- 打開 Linux Foundation 那篇新聞稿，找 Premier members 名單，數一數卡組織和穩定幣發行商是不是列在一起。
- 打開以太坊提案網站的 ERC-8004，搜尋「Payments are orthogonal to this protocol」。
- 小練習：Shared Payment Token 是「一張有用途與期限限制、讓代理動用你付款方式的授權」，它該放哪一層？答案是第 2 層授權。
