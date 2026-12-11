---
layout: wiki-entry
wiki: web3
wiki_id: card-payment-roles
kind: term
title: 發卡機構、收單機構、卡組織：刷一次卡有哪些角色
summary: 發卡機構是發卡給你的銀行，收單機構替店家收卡款，卡組織（例如 Visa）經營兩邊之間傳遞刷卡訊息的網路。
description: 刷卡時螢幕跳出「交易成功」，是誰答應的？從書店的一筆刷卡看懂發卡機構、收單機構、卡組織各做什麼，以及店家何時才算收到錢。
aliases: [發卡銀行, 收單銀行, 信用卡組織, 刷卡流程, 持卡人, issuer, acquirer, card network, Visa, Mastercard, 萬事達卡]
category: agent-pay
order: 15
verified: 2026-12-11
permalink: /education/crypto/wiki/card-payment-roles/
nav_active: education
needs: 用過卡或看過別人刷卡就能讀
takeaways:
  - 誰替店家把金額送出去
  - 誰決定這筆能不能刷
  - 刷過了和錢入帳差在哪裡
analogy:
  title: 校外教學的追加訂餐單
  text: 校外教學臨時要加一份午餐，店員把金額交給領隊，領隊透過聯絡群組問管班費的同學，管錢的人點頭才算數。把群組想成卡組織的網路就好懂了。它讓店家這一頭問得到管錢的那一頭，傳來一句「可以」時，店員手上還沒拿到錢。
confused:
  - name: 持卡人與發卡機構
    text: 持卡人是拿卡買東西的人。發卡機構把卡發給持卡人，收到刷卡請求時決定是否放行。
  - name: 授權與結算
    id: settlement
    text: 授權通過表示這筆可以刷。後面還要核對金額、在機構之間把錢付清，那一步叫結算。
  - name: 卡組織與發卡機構
    text: 卡面上的 Visa 標誌代表卡組織，它經營網路、訂規則。把卡發給你、決定一筆消費能不能刷的是發卡機構。
related: [agent-payment-routes, agent-payment-layers, who-refunds, identity-and-authorization, web2-web3-five-questions]
figure:
  src: /assets/img/diagrams/web3-wiki/term-card-payment-roles.svg
  width: 1064
  height: 448
  src_m: /assets/img/diagrams/web3-wiki/term-card-payment-roles-m.svg
  width_m: 400
  height_m: 1124
  alt: "刷一次卡的五個角色由左到右排成一列。你是持卡人，感應信用卡。書店是店家，送出 300 元並等候答覆。收單機構替書店收卡款，先接到書店送來的金額。卡組織經營傳訊息的網路並訂出規則，例如 Visa。發卡機構是發卡給你的銀行，檢查能不能刷，通常由它核准。請求「這筆 300 元能刷嗎？」從你一路傳到發卡機構，答覆「核准」再傳回書店櫃檯。核准之後書店還沒拿到錢：機構之間核對金額、把錢付清，收單機構再把扣除約定費用後的款項撥給書店。"
  caption: "刷卡機上的「核准」是發卡機構傳回的答覆，書店入帳還在後面。"
sources:
  - name: Visa 核心規則與產品服務規則（2026 年 10 月 24 日版）
    url: https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf
    note: 2026-12-11 下載全文，核對詞彙表 Issuer、Acquirer、Cardholder、Authorization、Clearing、Settlement、VisaNet、Dispute 的定義，以及第 1.5.6.2 節收單機構在店家請款後把扣除約定費用等項目的款項付給店家。
---
## 白話說

在書店感應信用卡，螢幕跳出「交易成功」。剛才是誰答應讓你刷？從櫃檯往回看，平常看不到的三個角色就出現了。

- **收單機構**和書店簽約，替書店收信用卡款，先接到店家送來的金額。
- **卡組織**經營兩邊傳遞訊息的網路，並訂出大家要守的規則。Visa 就是一個卡組織。
- **發卡機構**是發卡給你的銀行或機構。通常由它檢查這筆能不能刷，再把答覆傳回櫃檯。這一步叫授權。

## 一個例子

你買一本三百元的漫畫。店員看到「核准」，就把書裝進紙袋。要是他這時問「三百元已經進書店的帳戶了嗎」，光看刷卡機還答不出來。機構之間接下來才會核對該付多少錢、把錢付清（這步叫[結算]({{ '/education/crypto/wiki/settlement/' | relative_url }})），再由收單機構把扣除約定費用後的款項撥給書店。

## 要注意的地方

- 想知道誰核准了這筆消費，看發卡機構的名字。卡面上的卡組織標誌告訴你這張卡走哪個網路。
- 店員手上的核准訊息和店家帳戶裡的入帳紀錄，回答的是兩個不同時間點的問題。
- 刷卡買的東西沒送到，可以向發卡機構提出爭議（請它處理有問題的款項）。能不能拿回錢要看規則和證據，見[付款出錯誰能退]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})。

## 往深一層

以 Visa 公開的規則書為例，詞彙表這樣定義幾個詞：

- 發卡機構（Issuer）：和持卡人訂約、發卡給他的會員機構。
- 收單機構（Acquirer）：和店家簽約，並把交易送進卡組織系統的會員機構。
- 授權（Authorization）：發卡機構核准一筆交易的程序。規則書也列了由處理機構代為核准的情況，所以上面寫「通常」由發卡機構決定。
- 清算（Clearing）與結算（Settlement）：先核對交易紀錄、算出金額，再在會員機構之間報告並移轉該付的款項。
- 爭議（Dispute）：發卡機構退回給收單機構的一筆交易。

規則書第 1.5.6.2 節寫，店家送出請款後，收單機構要儘速把款項付給店家，金額是交易總額扣掉退款、折扣、爭議款與其他約定費用等項目。其他卡組織各有自己的規則，本條目沒有逐一核對。
