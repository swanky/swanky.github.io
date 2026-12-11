---
layout: wiki-entry
wiki: web3
wiki_id: agent-payment-layers
title: ACP、AP2、UCP、MPP、x402：這麼多協定，其實各管一層
summary: 訂便當要說清楚買哪幾個、你同意多少錢、來的人是誰，以及錢怎麼付到店家手上。這四件事可以各有一套規則。
description: 新聞說代理付款是「協定大戰」，把它們排開會發現多數不在同一層。用訂十個便當的過程分清四層各回答什麼問題、每層有哪些方案與提出者，以及真正同層較勁的只有哪兩組。
aliases: [代理付款協定, ACP, AP2, UCP, Trusted Agent Protocol, ERC-8004, 四層分工]
plain_title: AI 幫我買東西，下單、同意、付款各是誰管？
needs: 想到一次幫人訂便當的經驗就能讀
prereq: [protocol]
takeaways:
  - 下單要說清品項和數量
  - 認得助理，還要核對你准它買什麼
  - 同一張訂單可以用好幾套規則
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

店家認得來拿便當的人，就能讓他替全組多點一道菜嗎？還得看大家原先怎麼交代。換成 AI 助理跑腿也一樣，一張訂單有四件事要辦。

1. **下單**。店裡賣什麼？要把哪些品項和數量送給店家？
2. **授權**。你准助理買什麼？含運最多能花多少？
3. **認身分**。店家怎麼認出來下單的是哪個助理？
4. **付款**。錢怎麼從買方付到店家手上？最後付清款項叫作[結算]({{ '/education/crypto/wiki/settlement/' | relative_url }})。

買賣雙方的程式得約好怎麼交換這些資料，這種共同規則叫作[協定]({{ '/education/crypto/wiki/protocol/' | relative_url }})。新聞把一年多來陸續公布的方案稱為「協定大戰」。把它們排開來看，多數方案只處理四件事裡的一件，所以有些可以一起用。這四層是本站為了好懂做的整理，不是官方分類。各方案的名稱、全名和提出者，列在「往深一層」的表裡。

## 一個例子

讀書會請助理訂十個便當。店家收到「六葷四素」，這才知道要備什麼（下單）。店家還得知道你有沒有同意含運總額（授權）。就算店家確認過來下單的助理就是它聲稱的那一個（認身分），這也只說明它是誰，不代表你答應了這張單。

結果葷便當只剩五個。如果改訂五葷五素，來的還是同一個助理，訂單內容卻變了。它得回頭看你給的[購買授權]({{ '/education/crypto/wiki/identity-and-authorization/' | relative_url }})允不允許換餐。餐點和價格都確認了，最後才是錢怎麼付（付款）。

## 往深一層

把各套規則按它主要回答的問題排在一起，就能查出提出者與名稱。這些[公司與組織]({{ '/education/crypto/wiki/who-is-who/' | relative_url }})在同一筆交易裡可以各負責一段。

| 層 | 回答的問題 | 方案 | 誰提出的 |
|---|---|---|---|
| 1 找商品與下單 | 店裡有什麼、怎麼下單 | ACP、UCP | OpenAI 與 Stripe；Google 與 Shopify 等 |
| 2 授權 | 你同意買什麼、最多花多少 | AP2 的授權憑證（Mandate）、限用途與期限的付款授權（Shared Payment Token） | Google；Stripe |
| 3 身分 | 這個代理是誰、可不可信 | Trusted Agent Protocol、Agentic Tokens、ERC-8004 | Visa 與 Cloudflare；Mastercard；[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})的[提案]({{ '/education/crypto/wiki/eip-erc/' | relative_url }})草案 |
| 4 付款與結算 | 錢實際怎麼過去 | [卡組織]({{ '/education/crypto/wiki/card-payment-roles/' | relative_url }})的刷卡網路、[x402]({{ '/education/crypto/wiki/x402/' | relative_url }})、[MPP]({{ '/education/crypto/wiki/mpp/' | relative_url }}) | Coinbase 提出，現由 x402 Foundation 管理；Stripe 與 Tempo |

表裡的 ACP 指代理商務協定（Agentic Commerce Protocol），UCP 指通用商務協定（Universal Commerce Protocol）。AP2 是代理付款協定（Agent Payments Protocol），MPP 是機器付款協定（Machine Payments Protocol）。

- **實際發生的是「全都接」**：Stripe 的文件寫自己同時支援 MPP 與 x402。Google 發表 AP2 的同一天，就和 Coinbase 等夥伴推出把 x402 接進來的擴充。依專欄整理的 Visa 公告，Visa 在 2026 年 4 月推出的 Intelligent Commerce Connect 一個接口接 Trusted Agent Protocol、MPP、ACP、UCP 四種。x402 Foundation 的最高等級會員名單裡，Visa、Mastercard、American Express 與 Stripe、Google、Coinbase、Circle 並列。
- **同層正面較勁的只有兩組**：依專欄作者的判斷，是 x402 與 MPP（都做機器按次付費）、ACP 與 UCP（都管怎麼下單）。
- **治理往中立組織移動**：AP2 在 2026 年 4 月 28 日由 Google 捐給 FIDO Alliance（一個制定開放標準的產業協會），x402 在 2026 年交給 Linux Foundation 旗下的基金會。
- **身分層的做法**：Mastercard 的 Agentic Tokens 是給代理專用的代碼化卡號。Trusted Agent Protocol 建立在 HTTP Message Signature（替網路請求加上可核對的[簽名]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }})的既有標準）上，讓商家分辨可信的代理與惡意機器人。ERC-8004 目前是草案，原文寫明付款不在它的範圍，處理的是代理的身分與信譽。

## 容易誤會的地方

- 「等贏家出來再說」問錯了方向。要賣實體商品和要收一美分的查詢費，該看的層不同，答案也不同。
- 授權層的 AP2（Google 提出的授權規則）不挑付款方式，刷卡和[穩定幣]({{ '/education/crypto/wiki/stablecoin/' | relative_url }})都能搭。第 4 層的 MPP（機器付款協定）也是卡片與穩定幣都收，所以這張表不能簡化成「卡片派對上鏈派」，見[兩條付款路線]({{ '/education/crypto/wiki/agent-payment-routes/' | relative_url }})。

## 自己查證

1. 小練習：Shared Payment Token 是「一張有用途與期限限制、讓代理動用你付款方式的授權」，它該放哪一層？答案是第 2 層授權。
2. （進階）打開 Linux Foundation 那篇新聞稿，找 Premier members 名單，數一數卡組織和穩定幣發行商是不是列在一起。
3. （進階）打開以太坊提案網站的 ERC-8004，搜尋「Payments are orthogonal to this protocol」。
