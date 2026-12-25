---
layout: wiki-entry
wiki: web3
wiki_id: wallet
kind: term
title: 錢包
seo_title: 加密貨幣錢包是什麼？手機壞了，錢還拿得回來嗎
summary: 錢包是用來查看、轉出比特幣這類幣的工具，可以是手機程式；幣記在很多電腦共用的帳本上，不放在錢包裡。
description: 加密貨幣錢包是什麼？從手機壞掉以後還能不能用錢，分清楚錢包、帳戶，以及能讓你重新取得控制權的備份。
aliases: [錢包, wallet, crypto wallet, 加密貨幣錢包, 加密錢包, 電子錢包, 數位錢包, 皮夾]
category: basics
order: 3
verified: 2026-12-11
permalink: /education/crypto/wiki/wallet/
nav_active: education
needs: 不用任何基礎
takeaways:
  - 幣記在共用帳本上，不在錢包裡
  - 錢包保管的是動用帳戶的鑰匙
  - 換手機要靠備份才能找回帳戶
analogy:
  title: 圖書館的借閱畫面
  text: 你用手機查到還有兩本書沒還。換一支手機登入，還是看得到那兩本，因為紀錄一直在圖書館。錢包顯示的餘額也是這樣：換掉工具，帳上的紀錄還在。不同的是，圖書館忘記密碼可以找館員重設；自己保管的錢包沒有館員，備份弄丟就沒有人能幫你打開帳戶。
confused:
  - name: 手機支付
    text: 手機支付的餘額記在銀行或支付公司的帳上。這裡說的錢包，讀的是區塊鏈那本很多電腦共用的帳。
  - name: 帳戶
    text: 帳戶記在帳本上，有餘額和收支紀錄。錢包是打開帳戶的工具，許多錢包能同時管好幾個帳戶，也可以換一個錢包程式打開同一個帳戶。
  - name: 地址
    id: address
    text: 地址是你交給別人收款用的那串字。錢包可以把這串字顯示給你看。
related: [agent-wallet-limits, identity-and-authorization, agent-payment-routes, x402]
illus:
  src: /assets/img/web3-wiki/term-wallet.webp
  alt: "AI 生成插畫：實習生史旺姬雙手打開一個透明皮夾，裡面空空的只掛著一把金色鑰匙；戴白色笑臉大帽的老師指向後方一整面發光格子牆上亮起的小格。"
  width: 1536
  height: 1024
sources:
  - name: 以太坊官方〈Ethereum wallets〉
    url: https://ethereum.org/en/wallets/
    note: 2026-12-11 重新讀取，核對原文：錢包是用金鑰與帳戶互動的工具，可查餘額、送出交易；帳戶是一對金鑰；許多錢包可在同一個程式管理多個帳戶；可隨時更換錢包供應商；錢包供應商不保管你的資金；復原用的單字（seed phrase）是還原錢包的唯一方法，要抄下來收好、不要存在電腦裡；把幣放在交易所等於把保管權交給交易所；錢包的種類包括實體裝置、手機程式、瀏覽器外掛與桌面程式。
  - name: 以太坊官方〈How to use a wallet〉
    url: https://ethereum.org/en/guides/how-to-use-a-wallet/
    note: 2026-12-11 重新讀取，核對原文：同一個地址可在多個裝置上使用；錢包技術上只是顯示餘額、發起交易的介面，帳戶不存在錢包裡，而是在區塊鏈上；每個帳戶有自己的收款地址。
---
## 白話說

打開手機的銀行程式，你可以看餘額、把收款帳號給朋友、確認轉帳。[加密貨幣]({{ '/education/crypto/wiki/cryptocurrency/' | relative_url }})錢包做的也是這幾件事，所以很容易被想成「裝著幣的皮夾」。

其實幣不在手機裡。每個帳戶有多少幣、收過付過哪幾筆，都記在[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})這本很多台電腦共同保存的帳上。錢包負責兩件事：替你讀帳；保管一把能動用帳戶的鑰匙（叫[私鑰]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }})），在你按下確認時替你送出轉帳指示。

## 一個例子

社團退給你的活動費，昨天已經入帳，今天手機卻摔壞了。假設你用的是自己保管的錢包，設定時曾抄下一組用來還原帳戶的單字。你可以在新手機上用支援這種備份的錢包還原原帳戶，再看一次那筆退款。

要是跳過還原，直接建立新帳戶，看到零也很合理。昨天那筆錢仍記在舊帳戶名下。

## 要注意的地方

- 如果你和別人都沒有能還原或動用舊帳戶的資料，即使查得到餘額，也可能再也動不了那筆錢。
- 那組還原用的單字要自己收好。[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})官方的建議是抄在紙上、放在安全的地方，不要存在電腦裡。
- 有些服務替你保管可動用帳戶的鑰匙，例如把幣放在交易所（替人買賣加密貨幣的公司）。要判斷換手機時該找誰，先看[帳戶的鑰匙由誰保管]({{ '/education/crypto/learn/wallet-and-exchange/' | relative_url }}#custody)。
