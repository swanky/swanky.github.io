---
layout: wiki-entry
wiki: web3
wiki_id: token
kind: term
title: 代幣
seo_title: 代幣是什麼？查得到數量，不等於換得到東西
summary: 代幣是記在很多電腦共用的帳本上的一種單位，可以代表點數、票券等東西；每種能拿來做什麼，要看發行它的人訂的規則。
description: 用園遊會餐券算一次代幣餘額，分清楚帳本能查的持有數量，以及要看活動辦法才知道的兌換條件。
aliases: [代幣, token, tokens, 通證, 通証, 代币, 數位代幣]
category: basics
order: 7
verified: 2026-12-11
permalink: /education/crypto/wiki/token/
nav_active: education
needs: 不用任何基礎
takeaways:
  - 先問一枚代幣代表什麼
  - 有些按數量計算，有些要看編號
  - 帳本只記誰有幾枚，能換什麼看發行人
analogy:
  title: 園遊會的飲料券和摸彩券
  text: 飲料攤只數你手上有幾張券，哪一張都能換一杯。摸彩時，主持人反而要你拿出印著中獎號碼的那一張。兩種券就算印得一樣大，也不能交換著用。代幣同樣可以照用途設計，有的只要記數量，有的還要記是哪一枚。和紙券一樣，券本身不保證換得到東西，要看發券的人認不認。
confused:
  - name: 加密貨幣
    id: cryptocurrency
    text: 以太幣是以太坊這條鏈原本就有的幣。代幣是別人照共同規格、另外發在鏈上的單位，可以做成拿來付款的幣，也可以是票券或點數。
  - name: 穩定幣
    id: stablecoin
    text: 穩定幣可以用代幣的形式發行，目標是讓價格貼近指定的東西。遊戲裡的一枚代幣未必有這個目標。
  - name: NFT
    id: nft
    text: 逐枚編號、每一枚都不一樣的代幣，常被叫做 NFT。只記數量、每枚都相同的是另一類。
related: [eip-3009, stablecoin-usdc, payment-receipt-rights]
illus:
  src: /assets/img/web3-wiki/term-token.webp
  alt: "AI 生成插畫：園遊會攤位檯面上疊著發光圓形代幣和空白票券；實習生史旺姬舉起兩枚代幣，戴白色笑臉大帽的老師從攤位後面遞出一盒點心。"
  width: 1536
  height: 1024
sources:
  - name: 以太坊官方文件〈ERC-20 Token Standard〉
    url: https://ethereum.org/en/developers/docs/standards/tokens/erc-20/
    note: 2026-12-11 讀取，核對原文：代幣幾乎可以代表任何東西，例如線上平台的聲望點數、遊戲角色的技能、公司股份等金融資產、美元這類法定貨幣、一盎司黃金；ERC-20 是可互換代幣的規格，每一枚的種類與價值都和另一枚相同。
  - name: 以太坊官方文件〈ERC-721 Non-Fungible Token Standard〉
    url: https://ethereum.org/en/developers/docs/standards/tokens/erc-721/
    note: 2026-12-11 讀取，核對原文：非同質化代幣（NFT）用來以獨一無二的方式識別某樣東西，適合收藏品、通行鑰匙、彩券、演唱會與球賽的對號座位；同一份合約裡的每一枚都是唯一的，價值可以不同。
  - name: 以太坊改進提案〈ERC-20 Token Standard〉規格原文
    url: https://eips.ethereum.org/EIPS/eip-20
    note: 2026-12-11 重新讀取，核對原文：規格是智能合約裡代幣的標準介面；balanceOf 回傳某地址的餘額，transfer 把指定數量轉到某地址；全文沒有任何兌換實物的規定。
---
## 白話說

你在手遊裡有五點，先要知道是哪一種點數，才知道能換什麼。如果有人把這種點數發在[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})上，讓很多台電腦共用一本帳，帳上就能記下誰有幾點。這是代幣的一種用法。代幣也可以代表演唱會的對號座位、遊戲角色的技能，甚至美元這樣的錢。

## 一個例子

假設熱音社把餐券做成代幣，活動辦法寫「一枚換一份三明治，演出當天有效」。你原有三枚，成功轉給同學一枚，帳上剩兩枚。同學可以查到自己多了一枚。過了演出日，他即使還看得到那枚代幣，要不要補發餐點，仍得問熱音社。

## 要注意的地方

- 看見「持有一枚」時，先找誰承諾提供什麼，再看使用日期、地點和條件。光看餘額，答不出餐點能去哪裡領。
- 有的代幣一枚可以換同種的任何一枚。有的會逐枚編號，例如對應不同座位的門票，查的時候還要對座位。

## 往深一層

在以太坊上，代幣的帳由一段放在鏈上的程式（[智能合約]({{ '/education/crypto/wiki/smart-contract/' | relative_url }})）來記。ERC-20 是可互換代幣的共同規格，它要求每種代幣都能回答「這個地址有幾枚」（balanceOf），也能「把指定數量轉給某個地址」（transfer）。規格只管這些記帳動作，沒有一條寫這枚代幣能換到什麼；能換什麼，靠的是發行人另外的承諾。逐枚編號的代幣用另一份規格 ERC-721。
