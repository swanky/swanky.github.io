---
layout: wiki-entry
wiki: web3
wiki_id: address
kind: term
title: 地址
seo_title: 區塊鏈地址是什麼？收款時該給對方哪一串
summary: 地址是一串可以公開給別人的收款代號，對方照著它把幣轉給你；帳本不只一本，收款時還要說好用哪一本。
description: 同學要退你活動費時，該給他哪一串字？用收款情境看懂地址、網路名稱及能公開的資料。
aliases: [地址, address, wallet address, receiving address, 錢包地址, 收款地址, 錢包位址, 收款位址, 位址]
category: basics
order: 4
verified: 2026-12-11
permalink: /education/crypto/wiki/address/
nav_active: education
needs: 不用任何基礎
takeaways:
  - 地址可以公開給要付款的人
  - 地址要和收款的鏈一起核對
  - 用地址查得到這個帳戶的收支
analogy:
  title: 校慶面交的攤位號碼
  text: 同學請你把相機送到「十二號攤」，但校慶的操場和體育館各有一個十二號攤。只看號碼，兩邊都找得到，東西卻只會留在你送去的那一邊。幣的收款地址也要連同鏈的名稱一起看：有些鏈的規則相通，同一個帳戶在這幾條鏈上多半是同一串地址，可是各條鏈的帳各記各的，不互通。
confused:
  - name: 私鑰
    id: private-key-signature
    text: 地址可以給要付款的人。私鑰是用來同意動用帳戶的秘密，不需要給付款的人。
  - name: 交易編號
    id: transaction-id
    text: 同一個地址可以收到很多筆款項。交易編號用來查某一筆的狀態。
  - name: 銀行帳號
    text: 銀行帳號由銀行發給你。地址是依帳戶的金鑰算出來的一串字，各條鏈的格式也可能不同。
related: [ledger-guarantees, eip-3009, stablecoin-usdc]
figure:
  src: /assets/img/diagrams/web3-wiki/term-address.svg
  width: 960
  height: 408
  src_m: /assets/img/diagrams/web3-wiki/term-address-m.svg
  width_m: 400
  height_m: 916
  alt: "以以太坊為例，地址從私鑰算出來的關係圖。私鑰要保密，用來同意動用帳戶，不用給付款的人。公開金鑰和私鑰是一對，由私鑰算出來。地址再由公開金鑰算出，以 0x 開頭、共 42 個字元，可以公開。付款的同學收到兩件事：網路名稱和你的地址。反過來，給出地址也推不回私鑰。付款的同學只需要網路名稱和地址，用不到私鑰。"
  caption: "地址可以給人，私鑰留在自己手上；從地址推不回私鑰。"
sources:
  - name: 以太坊官方〈How to use a wallet〉
    url: https://ethereum.org/en/guides/how-to-use-a-wallet/
    note: 2026-12-11 重新讀取，核對原文：以太坊地址一律以 0x 開頭；許多錢包可複製地址或顯示 QR code；同一個地址可用在所有與以太坊相容（EVM）的區塊鏈上，比特幣等鏈用另一套規則與地址格式；轉帳時要確認收款人用的是同一個網路，各網路不互通；交易確認後不能取消。
  - name: 以太坊官方文件〈Ethereum accounts〉
    url: https://ethereum.org/en/developers/docs/accounts/
    note: 2026-12-11 重新讀取，核對原文：公開金鑰由私鑰產生，從公開金鑰推不回私鑰；地址取公開金鑰 Keccak-256 雜湊的最後 20 個位元組，加上 0x 共 42 個字元；簽署交易要用私鑰。
  - name: Bitcoin.org〈常見問題〉
    url: https://bitcoin.org/en/faq
    note: 2026-12-11 讀取，核對比特幣不是匿名的，使用它會留下大量公開紀錄，所有交易可在公開區塊鏈上查核。
---
## 白話說

請同學匯款時，你會給他銀行名稱和帳號，少一樣都匯不到。收幣也要告訴對方兩件事：走哪一條[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})（錢包畫面上通常寫成「網路」），以及你在那條鏈上的收款地址。

[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})是其中一條鏈。在[錢包]({{ '/education/crypto/wiki/wallet/' | relative_url }})裡選擇用以太坊收款，畫面上那串以「0x」開頭的英數字就是你的以太坊地址。你可以把它複製給同學，也可以請他直接掃畫面上的行動條碼（QR code）。

## 一個例子

社團要把剩下的活動費退給你，你把收款地址傳給總務。他貼好地址，畫面卻還要他選網路。這時先對一下你收款畫面上的網路名稱。有些網路（不同的鏈）用的是同一種地址，光靠地址填得進去，看不出他選對了沒有。

## 要注意的地方

- 轉出前，地址和網路都再核對一次。[交易]({{ '/education/crypto/wiki/transaction-id/' | relative_url }})一旦確認（正式記進帳本）就不能取消。
- 公開帳本可以按地址查紀錄。把地址貼進班群，看到的人也可能把那些收支和你連在一起。
- 對方要付你錢，只需要地址，用不到能動用你帳戶的秘密。想看為什麼同一種幣能走不同網路，可以讀[收款前怎麼核對網路]({{ '/education/crypto/learn/wallet-and-exchange/' | relative_url }}#usdt-network)。

## 往深一層

以太坊的地址是算出來的。每個帳戶有一對金鑰：保密的私鑰，以及由私鑰算出來的公開金鑰。把公開金鑰丟進一種叫 Keccak-256 的運算，取結果的最後 20 個位元組，前面加上「0x」，就是 42 個字元的地址。從公開金鑰推不回私鑰，所以把地址給人，不會洩漏私鑰。比特幣用另一套規則，地址的格式也不一樣。
