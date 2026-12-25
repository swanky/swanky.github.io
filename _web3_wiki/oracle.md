---
layout: wiki-entry
wiki: web3
wiki_id: oracle
kind: term
title: 預言機
seo_title: 預言機是什麼？鏈上的程式怎麼知道外面的事
summary: 預言機是把外面世界的消息送進共用帳本的管道，例如一場球賽的結果，讓帳本上的程式有資料可用。
description: 用班際接力賽的成績公告說明預言機從哪裡取資料、帳本上的程式為什麼不能自己上網查，以及資料送到了為什麼還可能出錯。
aliases: [預言機, oracle, blockchain oracle, 區塊鏈預言機, 神諭機, 樂觀預言機]
category: basics
order: 10
verified: 2026-12-11
permalink: /education/crypto/wiki/oracle/
nav_active: education
needs: 不用任何基礎
takeaways:
  - 帳本上的程式怎麼得知外面的消息
  - 名字有「預」字，卻不負責預測
  - 查結果時要一起看消息來源
analogy:
  title: 禮堂裡等成績的廣播員
  text: 接力賽在操場跑，頒獎在禮堂辦。禮堂裡的廣播員看不到終點，只能等工作人員拿成績單進來，才能念出得獎班級。預言機做的就像送成績單這一段。成績單從裁判桌還是觀眾席拿來，會影響廣播的答案。不像的地方是：廣播員覺得奇怪可以打電話問裁判，帳本上的程式不會問，送來什麼就用什麼。
confused:
  - name: 預測
    text: 預測是事先猜結果。預言機送的常常是已經發生的事，例如正式公布的成績。
  - name: 智能合約
    text: 預言機把資料帶進來，智能合約讀資料，照寫好的規則做事。
    id: smart-contract
  - name: 資料來源
    text: 預言機是送資料的管道，資料來源是它去查的地方，例如裁判的公告。管道沒壞，來源錯了，答案一樣錯。
related: [uma-optimistic-oracle, oracle-failures, prediction-market, ledger-guarantees, prediction-market-history]
illus:
  src: /assets/img/web3-wiki/term-oracle.webp
  alt: "AI 生成插畫：一隻金色機械鳥從敞開的窗外飛進來，嘴下吊著貼紅色封蠟的小膠囊；實習生史旺姬伸手去接，戴白色笑臉大帽的老師指著封蠟細看，窗外遠處有體育場。"
  width: 1536
  height: 1024
sources:
  - name: 以太坊官方文件〈Oracles〉
    url: https://ethereum.org/en/developers/docs/oracles/
    note: 2026-12-11 讀取，核對預言機是把鏈外資料提供給區塊鏈的應用、合約預設讀不到區塊鏈以外的資料、原因是各節點必須算出相同結果、預言機分鏈下與鏈上兩個部分、有單一機構與多方參與兩種做法，以及預言機出錯時合約會照錯的資料執行。
  - name: UMA 官方文件〈How does UMA's Oracle work?〉
    url: https://docs.uma.xyz/protocol-overview/how-does-umas-oracle-work
    note: 2026-12-11 讀取，核對提案人押保證金提出答案、挑戰期內任何人可提異議、沒人異議就照提案結案、有異議時交給質押 UMA 代幣的人投票。
---
## 白話說

你在教室裡想知道接力賽誰贏，可以打開學校的成績公告。有一種很多台電腦一起保管的帳本叫[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})，帳本上的程式卻不能像你一樣自己開網頁看結果。

想讓這個程式知道誰贏，得有個管道去約好的地方查成績，再把答案送進帳本。這種連接帳本和外面世界的管道叫預言機（oracle）。名字裡有個「預」字，它帶回來的卻常常是已經發生的事。

## 一個例子

假設體育社要把一張電子獎狀發給冠軍班，事先約好採用裁判簽完名的成績。場邊看板先亮出二班，裁判核對犯規紀錄後，正式公告寫的是三班。預言機如果去讀看板，獎狀就可能發給二班。兩份資料都看得到，只有一份符合約定。

## 要注意的地方

- 先找規則寫的是哪份公告，再查預言機帶回的是哪個答案。
- 資料進了帳本，只代表「有人把這個答案送進來」，不代表答案是對的。來源被動手腳，程式照樣會用。
- 有的預言機讓人先報答案，留一段時間給別人提出異議（表示反對）。遇到爭議時，要看它採用哪套規則。

## 往深一層

帳本上的程式不能自己上網，原因在區塊鏈的記帳方式：每台電腦都要把同一筆交易各算一遍，答案完全相同才記下來。如果程式可以去查某個網頁，不同電腦在不同時間查到的內容可能不一樣，就對不出同一個答案。所以外面的資料要先由預言機寫進帳本，大家再讀同一份。

預言機通常有兩個部分：帳本外面負責查資料的程式，和帳本上負責收資料的[智能合約]({{ '/education/crypto/wiki/smart-contract/' | relative_url }})。有的由單一機構提供，有的由多方一起提供。

另一種設計叫樂觀預言機：有人先押一筆保證金提出答案，期限內沒人反對就採用；有人押錢提異議，才交給一群先押了代幣的人投票。細節見[UMA 樂觀預言機]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})。
