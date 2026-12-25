---
layout: wiki-entry
wiki: web3
wiki_id: settlement
kind: term
title: 結算
seo_title: 結算是什麼？算出差額和付清款項差在哪
summary: 本條目用「結算」指付清款項的那一步。光是算出誰欠誰多少，還沒付清。
description: 從社團墊款與刷卡通知，分清「算出差額」和「付清款項」，並對照台灣中央銀行對結算、清算兩個詞的用法。
aliases: [結算, settlement, settle, 鏈上結算, onchain settlement, 支付清算, 清算, clearing, 款項交割]
category: basics
order: 14
verified: 2026-12-19
permalink: /education/crypto/wiki/settlement/
nav_active: education
needs: 不用任何基礎
takeaways:
  - 算出差額和付清差額有何不同
  - 刷卡核准了，錢不一定已經到店家
  - 為什麼央行文件把這一步叫「清算」
analogy:
  title: 兩個社團合辦義賣的零錢盒
  text: 美術社替熱音社墊了海報費，熱音社也替美術社墊了膠帶錢。收攤時，兩邊先把收據對一遍，扣掉互相代付的金額，才知道誰得補錢。等一邊從零錢盒拿出差額交給另一邊，這筆代墊款才付清。結算講的就是錢交到對方手上那一步。不像的地方是：社團當面點錢，銀行之間則是在帳戶上記一筆。
confused:
  - name: 授權
    text: 刷卡時，發卡給你的銀行先核准這筆金額。款項實際移轉是後面的步驟。
  - name: 央行所說的結算
    text: 中央銀行把支付指令的傳送、處理和應收應付差額的結計叫結算（clearing），把依應收應付金額記入指定帳戶、解除債權債務關係叫清算（settlement）。本條目說的結算，對應央行說的清算。
  - name: 預測市場的結算
    text: 在預測市場的文章裡，結算指照規則把錢和憑證交給該拿的一方，可能在買賣成交之後，也可能在題目有了答案之後。
    id: why-on-chain
related: [agent-payment-layers, why-on-chain, who-refunds, x402, mpp]
figure:
  src: /assets/img/diagrams/web3-wiki/term-settlement.svg
  width: 960
  height: 452
  src_m: /assets/img/diagrams/web3-wiki/term-settlement-m.svg
  width_m: 400
  height_m: 784
  alt: "刷一次卡的三步。第一步授權：發卡機構核准或拒絕這筆交易，這時刷卡機顯示「已核准」。第二步請款：替商家收款的機構發動收款。第三步結算。資金從發卡那一方移到商家那一方，店家這時才拿到錢。圖上標示「刷過了」和「店家拿到錢」之間有時間差，款項通常幾天內進商家的銀行帳戶。底部說明：只算出誰欠誰多少還不算結算，錢交到該收的一方才算。"
  caption: "「已核准」出現在第一步，店家拿到錢要等到第三步結算。"
sources:
  - name: 中央銀行，楊金龍總裁〈代幣化金融與央行貨幣的角色〉（2026 年 12 月 10 日，請選「演講詞」附件）
    url: https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html
    note: 2026-12-19 核對。第 1 頁註 1、第 4–5、7–9 頁核對批發型央行貨幣、跨行結算擔保專戶與跨行結算代幣的清算用途。
  - name: 中央銀行雙語詞彙〈清算〉
    url: https://www.cbc.gov.tw/tw/cp-1085-33559-A1B3B-1.html
    note: 2026-12-11 讀取，逐字核對中文釋義「指支付系統參加者間支付指令所產生之應收、應付金額，由清算機構予以貸、借記指定帳戶，以解除債權債務關係之處理程序」，英文名詞為 Settlement。
  - name: 中央銀行雙語詞彙〈結算〉
    url: https://www.cbc.gov.tw/tw/cp-1085-33578-74AE5-1.html
    note: 2026-12-11 讀取，逐字核對中文釋義「指支付系統參加者間支付指令之傳送、處理及應收或應付差額之結計等程序，此一程序可能包括支付指令的淨額抵銷，以及淨清算部位的計算」，英文名詞為 Clearing。
  - name: Stripe 說明文章〈Credit card payment authorization and transaction settlement process〉
    url: https://stripe.com/resources/more/credit-card-payment-authorization-and-transaction-settlement-process
    note: 2026-12-11 讀取，核對授權由發卡機構核准或拒絕、請款（capture）由收單方發動、settlement 是資金從發卡方帳戶移到商家帳戶，以及款項通常在幾天內轉進商家的銀行帳戶。
---
## 白話說

朋友先幫你買了午餐，你回訊息說「我欠你八十元」。你們已經對過帳，朋友的口袋裡卻還少了八十元。等你把錢交給她，這筆午餐費才付清。

在本條目與付款課程裡，「結算」指的就是付清款項這一步，英文是 settlement。前面那一步，也就是對帳、算出誰欠誰多少，不算結算。

如果文章寫「鏈上結算」，意思是款項的移轉記在[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})上。在公開的帳本，你可以查到轉帳地址與金額。在限制成員讀取的帳本，還要看你有什麼查閱權限。至於午餐裡少了顆蛋，要另外找店家處理。

## 一個例子

園遊會後，你替同學付了九十元印海報，她替你付了三十元買膠帶。兩筆相抵，她還欠你六十元。群組裡貼出算式時，你手上有的只是對帳結果。等她轉來六十元，你們才兩清。

## 要注意的地方

- 刷卡收到「已核准」的通知，代表[發卡的銀行]({{ '/education/crypto/wiki/card-payment-roles/' | relative_url }})同意這筆可以刷。錢實際轉到店家，還有後續步驟。
- 讀台灣中央銀行的文件時，先看英文。央行把算出應收應付叫「結算」（clearing），把實際移轉款項叫「清算」（settlement）。本站介紹央行試驗時，沿用央行的說法。
- 結算只管錢有沒有到。東西有沒有寄、能不能退，是另一回事。

## 往深一層

中央銀行的雙語詞彙把兩個詞分得很清楚。結算（clearing）是支付指令的傳送、處理，以及應收或應付差額的結計，可能包括把互相要付的金額抵銷，只算出淨額。清算（settlement）是照這些應收、應付金額，由清算機構在指定帳戶記入或扣除，解除雙方的債權債務關係。

刷卡也分好幾步。依 Stripe 的說明，先是授權：發卡機構核准或拒絕這筆交易。接著是請款：替商家收款的機構發動收款。最後才是 settlement：資金從發卡那一方的帳戶移到商家那一方的帳戶，款項通常在幾天內轉進商家的銀行帳戶。所以「刷過了」和「店家拿到錢」之間有時間差。

**為什麼央行把用來清算的工具叫「跨行結算代幣」？** 這是工具的專名。看它用來做哪一步，比從名字猜更準。央行在 2026 年 12 月說明，銀行在央行共同開立的跨行結算擔保專戶，餘額是央行準備金的一部分。央行同意試辦把部分餘額轉成跨行結算代幣，供金融機構間清算。

以黃金存摺的試辦規劃為例，銷售銀行把跨行結算代幣付給臺灣銀行，臺銀同步交付等值的黃金代幣給銷售銀行。這裡能查的是銀行間的交割，客戶有沒有領到實物要另外查。試著[核對兩筆模擬紀錄]({{ '/technical/rwa/taiwan-settlement/' | relative_url }}#exercise)，看一邊已付款、另一邊待確認時，手上的證據夠不夠。
