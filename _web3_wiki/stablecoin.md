---
layout: wiki-entry
wiki: web3
wiki_id: stablecoin
kind: term
title: 穩定幣
seo_title: 穩定幣是什麼？目標價和實際價格差在哪
summary: 穩定幣是一種網路上的幣，發行的人設法讓它的價格貼近某個目標，例如一枚貼近一美元；實際能換到的錢仍可能有差。
description: 用十枚美元穩定幣的假設報價試算，分清目標價和實際價格，並認識法定貨幣與發行商的兌回條件。
aliases: [穩定幣, stablecoin, stable coin, 美元穩定幣, 穩定币, 錨定, 脫鉤, 法定貨幣, 法幣, fiat money]
category: basics
order: 8
verified: 2026-12-11
permalink: /education/crypto/wiki/stablecoin/
nav_active: education
needs: 不用任何基礎
takeaways:
  - 美元穩定幣的目標是一枚貼近一美元
  - 「穩定」是目標，不是保證
  - 「一比一」要分清是承諾還是市價
analogy:
  title: 合購群裡的百元餐券
  text: 你拿到一張面額一百元的餐券，想把它讓給同學。同學今天只願意出九十五元。券上印的面額沒變，眼前這筆交易卻只能拿回九十五元。美元穩定幣也有兩個要分開看的數字，一個是它想維持的價格，一個是別人此刻願意付的價格。
confused:
  - name: 法定貨幣
    text: 美元、歐元這類由中央銀行發行、法律規定可以用來付款的錢。美元穩定幣不是美元本身，能不能換回美元，要看它由誰發行、按什麼條件換。
  - name: USDC
    id: stablecoin-usdc
    text: USDC 是一種以美元為目標的穩定幣。想知道能否直接找發行商兌回，要看它自己的條款。
  - name: 比特幣
    id: cryptocurrency
    text: 比特幣沒有要貼近哪個價格，價格隨買賣起伏。穩定幣則訂了一個想維持的目標價。
related: [stablecoin-usdc, agent-payment-routes, x402-quote, mpp]
figure:
  src: /assets/img/diagrams/web3-wiki/term-stablecoin.svg
  width: 960
  height: 392
  src_m: /assets/img/diagrams/web3-wiki/term-stablecoin-m.svg
  width_m: 400
  height_m: 780
  alt: "三張卡分開看美元穩定幣的「一比一」。目標價：1 美元，是發行商想讓一枚維持的價格，是目標，不是保證。此刻的市價：假設是 0.98 美元，是別人現在願意付的價格，十枚只換 9.8 美元，還差 0.2 美元。向發行商兌回：一枚換一美元，是發行商承諾的換法，要看誰有資格直接向它換錢。底部提問：把十枚寫成十美元之前，先問今天真的換得到十美元嗎？這還沒算手續費。"
  caption: "「一比一」可能指目標價、此刻的市價或兌回承諾，三者要分開看。"
sources:
  - name: 金融穩定委員會（FSB）〈全球穩定幣監理高階建議：最終報告〉詞彙表
    url: https://www.fsb.org/uploads/P170723-3.pdf
    note: 2026-12-11 下載 PDF（2023-07-17 發布）轉成文字後讀詞彙表，核對原文：穩定幣是設法相對於指定資產或一籃子資產維持穩定價值的加密資產；法幣參考型穩定幣以一種或多種法定貨幣為參考；準備型靠一池專用的準備資產維持價值；演算法型「聲稱」靠增減供給量維持價值。
  - name: 歐洲中央銀行〈What is money?〉
    url: https://www.ecb.europa.eu/ecb-and-you/explainers/tell-me-more/html/what_is_money.en.html
    note: 2026-12-11 重新讀取，核對原文：法定貨幣（fiat money）被宣告為法償貨幣、由中央銀行發行，不能直接兌換成黃金；歐元是法定貨幣。頁面沒有「清償債務」的說法。
  - name: 美國聯邦準備理事會常見問答〈Is it legal for a business in the United States to refuse cash as a form of payment?〉
    url: https://www.federalreserve.gov/faqs/currency_12772.htm
    note: 2026-12-11 讀取，核對美國法典第 31 篇第 5103 條：美國的硬幣與紙幣是法償貨幣，可用於一切債務、公共費用、稅捐與規費。
  - name: Circle〈USDC Terms〉
    url: https://www.circle.com/legal/usdc-terms
    note: 2026-12-11 重新讀取（條款標示最後更新 2026-10-15），核對原文：USDC 由等值的美元計價資產完全支持；Circle 承諾以 1 USDC 兌 1 美元；只有 A 類使用者能直接向 Circle 兌回，未開 Circle Mint 帳戶者不能；Circle 不保證 1 USDC 在其他平台上永遠等於 1 美元。
---
## 白話說

網購看到「十美元」，你知道商家用哪一國的錢標價。美元、歐元這類由中央銀行發行、法律規定可以用來付款的錢，叫法定貨幣。

如果有人發行一種可以在網路上轉給別人的幣（[加密貨幣]({{ '/education/crypto/wiki/cryptocurrency/' | relative_url }})的一種），設法讓一枚的價格一直貼近一美元，這就是美元穩定幣。發行它的公司叫發行商。

「穩定」是相對於它選的目標說的。目標可以是某種法定貨幣，也可以是別的資產或一籃子資產（幾種資產組成一組）。新聞裡說的「錨定」，指的就是讓價格跟著這個目標；價格明顯離開目標，叫「脫鉤」。

## 一個例子

同學在算社團的材料費，把十枚美元穩定幣直接寫成十美元。你問：「如果今天換回美元，真的夠付十美元嗎？」假設此時每枚只能換零點九八美元，十枚合計九點八美元，還差零點二美元，這還沒算手續費。

## 要注意的地方

- 讀到「一比一」時，先看是誰說的。可能是發行商承諾「拿一枚來，我換一美元給你」（這叫兌回），也可能只是別人此刻願意成交的價格。
- 「穩定」是目標，不是保證。以 USDC 這種美元穩定幣為例，條款寫明發行商不保證一枚在其他平台上永遠等於一美元。
- 就算發行商承諾兌回，也要看誰有資格直接向它換錢。[USDC 的條款]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }})分別寫了哪些人能直接兌回，以及在其他平台換錢時，價格可能差在哪裡。

## 往深一層

金融穩定委員會（FSB，協調各國金融主管機關的國際組織）的詞彙表，把穩定幣定義成「設法相對於指定資產或一籃子資產維持穩定價值的加密資產」，並依做法分出兩種。準備型靠一池專用的準備資產撐住價值；演算法型靠程式隨需求增減發行量，詞彙表對這一種用的動詞是「聲稱」維持穩定。以 USDC 為例，條款寫它由等值的美元計價資產完全支持。
