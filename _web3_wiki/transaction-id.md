---
layout: wiki-entry
wiki: web3
wiki_id: transaction-id
kind: term
title: 交易與交易編號（含鏈上手續費）
summary: 交易是請很多電腦共用的帳本記下一筆轉帳之類操作的指示；每筆交易有一串專屬編號，拿它可以查處理到哪一步。
description: 同學貼了一串交易編號，該怎麼看款項有沒有到？查狀態、對收款人和金額，再看另外付的手續費。
aliases: [交易, 交易編號, transaction, transaction ID, TXID, TxHash, transaction hash, 交易雜湊, 交易哈希, 鏈上手續費, gas fee, gas]
category: basics
order: 6
verified: 2026-12-11
permalink: /education/crypto/wiki/transaction-id/
nav_active: education
needs: 不用任何基礎
takeaways:
  - 有編號時，交易可能還在等
  - 成功後也要核對收款人和金額
  - 鏈上手續費是處理指示的費用
analogy:
  title: 洗照片的取件單
  text: 你把社團合照交給店員，馬上就拿到取件單。隔天店員照著單號找到那一袋，還要看袋上的註記，才知道照片洗好了沒。交易編號也是這個用處：它讓大家找得到同一筆指示，處理到哪裡要看旁邊的狀態。不同的是，取件單號由店家編，交易編號是從指示的內容算出來的。
confused:
  - name: 收款地址
    id: address
    text: 地址指出幣要轉給誰。編號指出你要查的是哪一筆交易。
  - name: 訂單編號
    text: 商店用訂單編號查你買了什麼。交易編號能帶你找到付款紀錄，商品明細要回商店看。
related: [ledger-guarantees, payment-receipt-rights, who-refunds]
figure:
  src: /assets/img/diagrams/web3-wiki/term-transaction-id.svg
  width: 1024
  height: 528
  src_m: /assets/img/diagrams/web3-wiki/term-transaction-id-m.svg
  width_m: 400
  height_m: 1036
  alt: "左邊是同學貼來的交易編號，貼進誰都能用的查帳網頁：區塊鏈瀏覽器。中間是查得到的查詢結果：狀態（等待中、失敗或成功）、發送地址（從哪個地址轉出）、收款地址（轉給哪個地址）、幣種與數量（轉了什麼、轉多少）、手續費（處理這筆的費用）。右邊說明怎麼讀：顯示等待中或失敗，還不能算收到；顯示成功，再核對收款地址是不是你的、幣種和數量對不對；查不到的是這筆錢付的是什麼，要對照訂單。"
  caption: "交易編號查得到狀態與收付資料，查不到這筆錢買了什麼。"
sources:
  - name: 以太坊官方文件〈Transactions〉
    url: https://ethereum.org/en/developers/docs/transactions/
    note: 2026-12-11 重新讀取，核對原文：交易是帳戶發出、經密碼學簽署的指示；送出後第一步就產生交易雜湊（編號），接著廣播進等待處理的交易池，被驗證者收進區塊才算成功，之後再升級為 finalized；gas 指處理交易所需的運算量，單純轉帳用 21,000 單位；範例 (190 + 10) × 21,000 = 4,200,000 gwei（0.0042 ETH），付款人扣 1.0042 ETH、收款人得 1.0 ETH，基本費銷毀、小費歸驗證者。
  - name: 以太坊官方文件〈Block explorers〉
    url: https://ethereum.org/en/developers/docs/data-and-analytics/block-explorers/
    note: 2026-12-11 重新讀取，核對查詢頁的交易欄位：交易雜湊、狀態（等待中、失敗或成功）、發送地址、接收地址、轉帳數量、手續費（gas 價格乘以用量）、轉移的代幣。
  - name: 以太坊官方文件〈Intro to Ethereum〉
    url: https://ethereum.org/en/developers/docs/intro-to-ethereum/
    note: 2026-12-11 讀取，核對以太幣（ETH）是以太坊原生的加密貨幣。
---
## 白話說

網購一下單就有訂單編號，東西可能還沒出貨。轉幣時也有類似的編號。你請[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})「把這筆幣轉過去」，這道指示就叫交易。[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})（其中一條區塊鏈）會根據指示的內容算出一串字，這就是交易編號，指示還在排隊時就有了。

## 一個例子

兩個同學都說已經把合買貼紙的錢轉給你。你打開查帳用的網頁（叫區塊鏈瀏覽器，誰都能用），分別輸入兩人給的編號。第一筆顯示「等待中」，目前還不能勾已收款；要是顯示「失敗」，這一筆同樣不能算收到。第二筆顯示「成功」，再核對畫面上的收款[地址]({{ '/education/crypto/wiki/address/' | relative_url }})是不是你的，以及幣種和數量對不對。這樣才知道誰的那一份到了。

## 要注意的地方

- 查到一筆成功的轉帳，仍要對照訂單。只看編號，分不出這筆錢是付貼紙還是別的東西。
- 鏈上手續費是請網路處理指示的費用。以太坊把執行指示花掉的工作量用一種叫 gas 的單位計算。用掉多少單位，乘上每單位實際收的價格，就是手續費。
- 直接轉以太幣（以太坊這條鏈自己的幣）給你時，手續費由付款人另付，不會從你收到的數量裡扣。

## 往深一層

以太坊官方文件有一個算例。單純轉一筆以太幣要用 21,000 單位 gas，假設每單位收 200 gwei（gwei 是以太幣的小單位，十億分之一枚），手續費是 200 × 21,000 = 4,200,000 gwei，也就是 0.0042 枚。付款人轉 1 枚，帳上少 1.0042 枚，收款人多 1 枚。手續費分兩塊：基本費直接銷毀，小費給把這筆交易收進區塊的驗證者。

「成功」之後還有一步。收進區塊的交易會再升級成「最終確定」，文件寫到了這個狀態，要改動它得發動代價達數十億美元的攻擊。
